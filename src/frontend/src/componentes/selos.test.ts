import { describe, expect, it } from 'vitest'
import { diasAtePrazo } from './selos'

describe('diasAtePrazo', () => {
  it('conta os dias pelo dia de UTC, como o back-end', () => {
    // 20:30 de 06/12 em Manaus (UTC-4) já é 07/12 em UTC.
    const agora = new Date('2026-12-07T00:30:00Z')
    expect(diasAtePrazo('2026-12-06', agora)).toBe(-1)
    expect(diasAtePrazo('2026-12-07', agora)).toBe(0)
    expect(diasAtePrazo('2026-12-10', agora)).toBe(3)
  })

  it('sem data-limite não há prazo', () => {
    expect(diasAtePrazo(null)).toBeNull()
  })
})
