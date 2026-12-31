import { describe, expect, it } from 'vitest'

import { sanitizeIdentitySegment } from './report-artifacts'

describe('sanitizeIdentitySegment', () => {
  it('keeps short identity segments unchanged after character normalization', () => {
    expect(sanitizeIdentitySegment(' attempt 2026/10/19 ')).toBe('attempt-2026-10-19')
    expect(sanitizeIdentitySegment('')).toBe('default')
    expect(sanitizeIdentitySegment('matrix-model-a')).toBe('matrix-model-a')
  })

  it('caps long matrix identity segments deterministically below filesystem NAME_MAX', () => {
    const longMatrixA = `matrix-${Array.from({ length: 8 }, (_, i) => `run-solver-candidate-${i}-verifier-executable-verifier`).join('--')}`
    const longMatrixB = `${longMatrixA}--extra`

    const boundedA1 = sanitizeIdentitySegment(longMatrixA)
    const boundedA2 = sanitizeIdentitySegment(longMatrixA)
    const boundedB = sanitizeIdentitySegment(longMatrixB)

    expect(longMatrixA.length).toBeGreaterThan(255)
    expect(boundedA1.length).toBeLessThanOrEqual(120)
    expect(boundedA1).toBe(boundedA2)
    expect(boundedA1).not.toBe(boundedB)
    expect(boundedA1).toMatch(/^[\w.-]+-[0-9a-f]{16}$/)
  })

  it('avoids leading hyphen when a long segment trims to an empty prefix', () => {
    const dashes = '-'.repeat(140)
    const bounded = sanitizeIdentitySegment(dashes)
    expect(bounded).toMatch(/^[0-9a-f]{16}$/)
  })
})
