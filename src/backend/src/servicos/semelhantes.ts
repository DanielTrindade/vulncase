import { and, desc, eq, inArray, ne, or, sql, type SQL } from 'drizzle-orm'
import {
  STATUS_NAO_ENCERRADOS,
  type FiltroSemelhantes,
  type MotivoSemelhanca,
} from '@vulncase/compartilhado'
import type { BancoDados } from '../db/cliente.js'
import { achados, projetos } from '../db/schema.js'
import { RecursoNaoEncontradoError } from '../dominio/erros.js'

/** Títulos mais curtos que isso dão falsos positivos demais na comparação por trigramas. */
const TITULO_MINIMO = 8
/** Similaridade de trigramas (0 a 1) a partir da qual dois títulos são considerados parecidos. */
const SIMILARIDADE_MINIMA = 0.4
const LIMITE = 5

const normalizar = (v: SQL | string) => sql`lower(btrim(${v}))`

/**
 * Possíveis duplicatas de um achado (issue #50): os achados não encerrados do mesmo
 * projeto com a mesma localização e o mesmo CWE, ou com título parecido. É só um aviso;
 * nada é mesclado nem bloqueado.
 */
export async function buscarSemelhantes(db: BancoDados, projetoId: string, f: FiltroSemelhantes) {
  const [projeto] = await db
    .select({ id: projetos.id })
    .from(projetos)
    .where(eq(projetos.id, projetoId))
  if (!projeto) throw new RecursoNaoEncontradoError('Projeto não encontrado.')

  const titulo = f.titulo && f.titulo.length >= TITULO_MINIMO ? f.titulo : undefined
  const localizacao = f.localizacao || undefined
  const porLocalizacao =
    localizacao && f.cweId !== undefined
      ? and(
          eq(normalizar(sql`${achados.localizacao}`), normalizar(localizacao)),
          eq(achados.cweId, f.cweId),
        )!
      : undefined
  const similaridade = titulo ? sql<number>`similarity(${achados.titulo}, ${titulo})` : undefined
  const porTitulo = similaridade ? sql`${similaridade} >= ${SIMILARIDADE_MINIMA}` : undefined

  const criterios = [porLocalizacao, porTitulo].filter((c): c is SQL => c !== undefined)
  if (criterios.length === 0) return []

  const linhas = await db
    .select({
      id: achados.id,
      codigo: achados.codigo,
      titulo: achados.titulo,
      severidade: achados.severidade,
      status: achados.status,
      localizacao: achados.localizacao,
      cweId: achados.cweId,
      mesmaLocalizacao: porLocalizacao ? sql<boolean>`${porLocalizacao}` : sql<boolean>`false`,
      tituloParecido: porTitulo ? sql<boolean>`${porTitulo}` : sql<boolean>`false`,
    })
    .from(achados)
    .where(
      and(
        eq(achados.projetoId, projetoId),
        inArray(achados.status, [...STATUS_NAO_ENCERRADOS]),
        f.excluirId ? ne(achados.id, f.excluirId) : undefined,
        or(...criterios),
      ),
    )
    .orderBy(
      ...[porLocalizacao, similaridade]
        .filter((c): c is SQL => c !== undefined)
        .map((c) => desc(c)),
      achados.codigo,
    )
    .limit(LIMITE)

  return linhas.map(({ mesmaLocalizacao, tituloParecido, ...a }) => {
    const motivos: MotivoSemelhanca[] = []
    if (mesmaLocalizacao) motivos.push('localizacao-cwe')
    if (tituloParecido) motivos.push('titulo')
    return { ...a, motivos }
  })
}
