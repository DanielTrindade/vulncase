export interface DadosResumo {
  totalAbertos: number
  abertosCriticos: number
  abertosAltos: number
  aguardandoVerificacao: number
  semResponsavel: number
  vencidos: number
  maisAtrasado: { codigo: string; diasAtraso: number; responsavel: string | null } | null
  corrigidosUltimos30Dias: number
}

const contar = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`

function destaques(d: DadosResumo): string {
  const partes = [
    d.abertosCriticos > 0 ? contar(d.abertosCriticos, 'crítico', 'críticos') : null,
    d.abertosAltos > 0 ? `${d.abertosAltos} de severidade alta` : null,
  ].filter((p): p is string => p !== null)
  return partes.length > 0 ? `, ${partes.join(' e ')}` : ''
}

function prazos(d: DadosResumo): string {
  const quem = (r: string | null) => (r ? `com ${r}` : 'sem responsável')
  const atrasado = d.maisAtrasado
  if (!atrasado) return `${contar(d.vencidos, 'passou', 'passaram')} do prazo.`
  const detalhe = `${atrasado.codigo}, vencido há ${contar(atrasado.diasAtraso, 'dia', 'dias')}, ${quem(atrasado.responsavel)}`
  return d.vencidos === 1
    ? `1 passou do prazo: ${detalhe}.`
    : `${d.vencidos} passaram do prazo; o mais atrasado é ${detalhe}.`
}

/**
 * Resumo em texto dos indicadores do painel (issue #51). É determinístico: as frases
 * saem só dos números, sem serviço externo nem inteligência artificial.
 */
export function resumirIndicadores(d: DadosResumo): string[] {
  const frases =
    d.totalAbertos === 0
      ? ['Nenhum achado aberto.']
      : [`${contar(d.totalAbertos, 'achado aberto', 'achados abertos')}${destaques(d)}.`]
  if (d.vencidos > 0) frases.push(prazos(d))
  if (d.semResponsavel > 0)
    frases.push(`${d.semResponsavel} ${d.semResponsavel === 1 ? 'está' : 'estão'} sem responsável.`)
  if (d.aguardandoVerificacao > 0)
    frases.push(
      `${d.aguardandoVerificacao} ${d.aguardandoVerificacao === 1 ? 'aguarda' : 'aguardam'} verificação.`,
    )
  if (d.corrigidosUltimos30Dias > 0)
    frases.push(
      `Nos últimos 30 dias, ${d.corrigidosUltimos30Dias} ${d.corrigidosUltimos30Dias === 1 ? 'foi corrigido' : 'foram corrigidos'}.`,
    )
  return frases
}
