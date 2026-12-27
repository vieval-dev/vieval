import type { CacheFileHandle, CacheFileOptions, CacheNamespace, TaskCacheRuntime } from './types'

import process from 'node:process'

import { Buffer } from 'node:buffer'
import { createReadStream, createWriteStream } from 'node:fs'
import { access, mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'

/**
 * Options for creating the filesystem-backed task cache runtime.
 */
export interface CreateFilesystemTaskCacheRuntimeOptions {
  /**
   * Absolute cache root directory.
   */
  cacheRootDirectory: string
  /**
   * Project identifier under one workspace cache scope.
   */
  projectName: string
  /**
   * Workspace identifier used to share cache roots across projects.
   */
  workspaceId: string
}

/**
 * Creates a deterministic filesystem-backed task cache runtime.
 *
 * Use when:
 * - eval tasks need reproducible cache paths for expensive pre-processing outputs
 * - benchmark adapters need one artifact-oriented API for text/json/binary reads and writes
 *
 * Expects:
 * - `cacheRootDirectory` to be writable by the running process
 * - `workspaceId` + `projectName` to stay stable for reproducible paths
 *
 * Returns:
 * - task cache runtime that resolves namespaced file handles under:
 *   `<cacheRootDirectory>/<workspaceId>/<projectName>/<namespace>/...`
 */
export function createFilesystemTaskCacheRuntime(
  options: CreateFilesystemTaskCacheRuntimeOptions,
): TaskCacheRuntime {
  const workspaceDirectory = sanitizePathSegment(options.workspaceId)
  const projectDirectory = sanitizePathSegment(options.projectName)
  const baseDirectory = join(options.cacheRootDirectory, workspaceDirectory, projectDirectory)

  return {
    namespace(name) {
      return createCacheNamespace(baseDirectory, name)
    },
  }
}

/**
 * Normalizes cache file options into deterministic relative path segments.
 *
 * Before:
 * - `{ key: ['cases', 'dataset hash', 'v1'], ext: 'json' }`
 *
 * After:
 * - `['cases', 'dataset-hash', 'v1.json']`
 */
export function normalizeCacheFilePathSegments(options: CacheFileOptions): string[] {
  const sanitizedKey = options.key.map(segment => sanitizePathSegment(segment))
  const extension = normalizeExtension(options.ext, options.mediaType)

  if (sanitizedKey.length === 0) {
    return extension == null ? ['artifact'] : [`artifact.${extension}`]
  }

  if (extension == null) {
    return sanitizedKey
  }

  const withoutTail = sanitizedKey.slice(0, Math.max(0, sanitizedKey.length - 1))
  const tail = sanitizedKey[sanitizedKey.length - 1] ?? 'artifact'
  return [...withoutTail, `${tail}.${extension}`]
}

function createCacheFileHandle(path: string): CacheFileHandle {
  return {
    async exists() {
      try {
        await access(path)
        return true
      }
      catch {
        return false
      }
    },
    async loadAsCasesInput<T>() {
      return await this.readJson<T[]>()
    },
    async loadAsExpectFixture<T>() {
      return await this.readJson<T>()
    },
    openReadStream() {
      return createReadStream(path)
    },
    async openWriteStream() {
      await mkdir(dirname(path), { recursive: true })
      return createWriteStream(path)
    },
    path,
    async readBuffer() {
      return await readFile(path)
    },
    async readJson<T>() {
      return JSON.parse(await readFile(path, 'utf-8')) as T
    },
    async readText(encoding = 'utf-8') {
      return await readFile(path, encoding)
    },
    async writeBuffer(value) {
      await writeAtomically(path, value)
    },
    async writeJson(value) {
      await writeAtomically(path, `${JSON.stringify(value, null, 2)}\n`)
    },
    async writeText(value, encoding = 'utf-8') {
      await writeAtomically(path, Buffer.from(value, encoding))
    },
  }
}

function createCacheNamespace(baseDirectory: string, namespace: string): CacheNamespace {
  return {
    file(options) {
      const relativePathSegments = normalizeCacheFilePathSegments(options)
      return createCacheFileHandle(join(baseDirectory, sanitizePathSegment(namespace), ...relativePathSegments))
    },
  }
}

function normalizeExtension(extension: string | undefined, mediaType: string | undefined): string | undefined {
  if (extension != null) {
    const trimmed = extension.trim().replace(/^\.+/, '')
    if (trimmed.length > 0) {
      const sanitized = trimmed.replace(/[^\w.-]+/g, '-')
      if (sanitized !== '.' && sanitized !== '..') {
        return sanitized
      }
    }
  }

  if (mediaType == null || mediaType.length === 0) {
    return undefined
  }

  if (mediaType === 'application/json') {
    return 'json'
  }

  if (mediaType === 'text/plain') {
    return 'txt'
  }

  if (mediaType === 'audio/wav') {
    return 'wav'
  }

  return undefined
}

function sanitizePathSegment(value: string): string {
  const normalized = value.trim()
  if (normalized.length === 0) {
    return 'default'
  }

  const sanitized = normalized.replace(/[^\w.-]+/g, '-')
  if (sanitized === '.' || sanitized === '..') {
    return 'default'
  }

  return sanitized
}

async function writeAtomically(path: string, content: Buffer | string): Promise<void> {
  const directory = dirname(path)
  const temporaryPath = `${path}.tmp-${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
  await mkdir(directory, { recursive: true })
  try {
    await writeFile(temporaryPath, content)
    await rename(temporaryPath, path)
  }
  catch (error) {
    await rm(temporaryPath, { force: true }).catch(() => undefined)
    throw error
  }
}
