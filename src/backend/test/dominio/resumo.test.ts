import { describe, expect, it } from 'vitest'
import { resumirIndicadores, type DadosResumo } from '../../src/dominio/resumo.js'

const vazio: DadosResumo = {
  totalAbertos: 0,
  abertosCriticos: 0,
  abertosAltos: 0,
  aguardandoVerificacao: 0,
  semResponsavel: 0,
  vencidos: 0,
  maisAtrasado: null,
  corrigidosUltimos30Dias: 0,
}

describe('resumo automático dos achados (issue #51)', () => {
  it('sem achados abertos', () => {
    expect(resumirIndicadores(vazio)).toEqual(['Nenhum achado aberto.'])
  })

  it('um achado aberto, sem gravidade alta', () => {
    expect(resumirIndicadores({ ...vazio, totalAbertos: 1 })).toEqual(['1 achado aberto.'])
  })

  it('destaca críticos e altos entre os abertos', () => {
    expect(resumirIndicadores({ ...vazio, totalAbertos: 4, abertosCriticos: 1 })[0]).toBe(
      '4 achados abertos, 1 crítico.',
    )
    expect(resumirIndicadores({ ...vazio, totalAbertos: 5, abertosAltos: 2 })[0]).toBe(
      '5 achados abertos, 2 de severidade alta.',
    )
    expect(
      resumirIndicadores({ ...vazio, totalAbertos: 8, abertosCriticos: 3, abertosAltos: 1 })[0],
    ).toBe('8 achados abertos, 3 críticos e 1 de severidade alta.')
  })

  it('um vencido, com o responsável', () => {
    const r = resumirIndicadores({
      ...vazio,
      totalAbertos: 2,
      vencidos: 1,
      maisAtrasado: { codigo: 'WEB-0003', diasAtraso: 1, responsavel: 'Carla Desenvolvedora' },
    })
    expect(r[1]).toBe('1 passou do prazo: WEB-0003, vencido há 1 dia, com Carla Desenvolvedora.')
  })

  it('vários vencidos, o mais atrasado sem responsável', () => {
    const r = resumirIndicadores({
      ...vazio,
      totalAbertos: 6,
      vencidos: 4,
      maisAtrasado: { codigo: 'REDE-0003', diasAtraso: 10, responsavel: null },
    })
    expect(r[1]).toBe(
      '4 passaram do prazo; o mais atrasado é REDE-0003, vencido há 10 dias, sem responsável.',
    )
  })

  it('sem responsável e aguardando verificação, no singular e no plural', () => {
    expect(
      resumirIndicadores({
        ...vazio,
        totalAbertos: 3,
        semResponsavel: 1,
        aguardandoVerificacao: 1,
      }),
    ).toEqual(['3 achados abertos.', '1 está sem responsável.', '1 aguarda verificação.'])
    expect(
      resumirIndicadores({
        ...vazio,
        totalAbertos: 5,
        semResponsavel: 3,
        aguardandoVerificacao: 2,
      }),
    ).toEqual(['5 achados abertos.', '3 estão sem responsável.', '2 aguardam verificação.'])
  })

  it('corrigidos nos últimos 30 dias, mesmo sem abertos', () => {
    expect(resumirIndicadores({ ...vazio, corrigidosUltimos30Dias: 1 })).toEqual([
      'Nenhum achado aberto.',
      'Nos últimos 30 dias, 1 foi corrigido.',
    ])
    expect(resumirIndicadores({ ...vazio, totalAbertos: 1, corrigidosUltimos30Dias: 2 })).toEqual([
      '1 achado aberto.',
      'Nos últimos 30 dias, 2 foram corrigidos.',
    ])
  })

  it('vencidos sem o mais atrasado informado citam só a contagem', () => {
    expect(resumirIndicadores({ ...vazio, totalAbertos: 2, vencidos: 2 })[1]).toBe(
      '2 passaram do prazo.',
    )
  })
})
