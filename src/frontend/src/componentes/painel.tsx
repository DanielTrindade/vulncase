import { Link, useNavigate } from 'react-router'
import { ArrowRightIcon } from 'lucide-react'
import {
  ROTULOS_SEVERIDADE,
  ROTULOS_STATUS,
  SEVERIDADES,
  STATUS_NAO_ENCERRADOS,
  type StatusAchado,
} from '@vulncase/compartilhado'
import type { Indicadores } from '@/api/painel'
import type { Projeto } from '@/api/projetos'
import { cn } from '@/lib/utils'
import { COR_SEVERIDADE, Prazo, Pulseira, SeloSeveridade, SeloStatus } from './selos'

export function urlLista(
  projetoId: string | undefined,
  filtros: Record<string, string | readonly string[]>,
) {
  const p = new URLSearchParams()
  if (projetoId) p.set('projetoId', projetoId)
  for (const [k, v] of Object.entries(filtros))
    for (const x of Array.isArray(v) ? v : [v]) p.append(k, x)
  return `/achados?${p.toString()}`
}

const plural = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`

const foco =
  'outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-0'

function Pendencias({ dados, projetoId }: { dados: Indicadores; projetoId?: string }) {
  const itens = [
    {
      id: 'vencidos',
      qtd: dados.vencidos,
      rotulo: dados.vencidos === 1 ? 'vencido' : 'vencidos',
      url: urlLista(projetoId, { vencido: 'true', ordenarPor: 'severidade' }),
    },
    {
      id: 'sem-responsavel',
      qtd: dados.semResponsavel,
      rotulo: 'sem responsável',
      url: urlLista(projetoId, {
        status: STATUS_NAO_ENCERRADOS,
        semResponsavel: 'true',
        ordenarPor: 'severidade',
      }),
    },
  ]
  return (
    <ul className="flex flex-wrap gap-2">
      {itens.map((i) => (
        <li key={i.id}>
          <Link
            to={i.url}
            data-pendencia={i.id}
            className={cn(
              'inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-sm transition-colors duration-150',
              i.qtd > 0
                ? 'border-destructive/40 text-destructive hover:bg-destructive/10'
                : 'border-border text-muted-foreground hover:bg-muted',
              foco,
            )}
          >
            <span className="font-bold tabular-nums">{i.qtd}</span> {i.rotulo}
            <ArrowRightIcon className="size-3.5" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

function Fila({ dados, projetoId }: { dados: Indicadores; projetoId?: string }) {
  const navegar = useNavigate()
  const resto = dados.totalAbertos - dados.maisGraves.length
  return (
    <section aria-labelledby="titulo-fila" className="overflow-hidden rounded-lg border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 pt-5 pb-4">
        <div>
          <h2 id="titulo-fila" className="text-base font-bold">
            Abertos por gravidade e prazo
          </h2>
          <p className="text-sm text-muted-foreground">
            {dados.maisGraves.length < dados.totalAbertos
              ? `Os ${dados.maisGraves.length} primeiros de ${dados.totalAbertos}`
              : `${dados.totalAbertos} ${dados.totalAbertos === 1 ? 'achado' : 'achados'}`}
          </p>
        </div>
        <Pendencias dados={dados} projetoId={projetoId} />
      </div>
      {dados.maisGraves.length === 0 ? (
        <p className="mx-5 mb-5 rounded-md bg-muted px-4 py-8 text-center text-[15px] text-muted-foreground">
          Nenhum achado aberto. A fila está vazia.
        </p>
      ) : (
        <>
          <div
            aria-hidden
            className="hidden grid-cols-[104px_minmax(0,1fr)_190px_150px] gap-4 border-y bg-muted/60 px-5 py-2 text-[13px] text-muted-foreground lg:grid"
          >
            <span>Severidade</span>
            <span>Achado</span>
            <span>Etapa e responsável</span>
            <span>Prazo</span>
          </div>
          <ol className="divide-y border-b lg:border-t-0">
            {dados.maisGraves.map((a) => (
              <li
                key={a.id}
                onClick={() => navegar(`/achados/${a.id}`)}
                className="grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-2 px-5 py-3 transition-colors duration-150 lg:grid-cols-[104px_minmax(0,1fr)_190px_150px] [@media(hover:hover)]:hover:bg-muted/60"
              >
                <Pulseira severidade={a.severidade} />
                <div className="min-w-0">
                  <Link
                    to={`/achados/${a.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className={cn('block truncate rounded-sm font-semibold hover:underline', foco)}
                  >
                    {a.titulo}
                  </Link>
                  <span className="block truncate text-[13px] text-muted-foreground">
                    <span className="font-mono">{a.codigo}</span> · {a.projeto.nome}
                  </span>
                </div>
                <div className="col-start-2 grid gap-0.5 lg:col-start-auto">
                  <SeloStatus status={a.status} />
                  <span
                    className={cn(
                      'truncate text-[13px]',
                      a.responsavel ? 'text-muted-foreground' : 'font-semibold text-destructive',
                    )}
                  >
                    {a.responsavel?.nome ?? 'Sem responsável'}
                  </span>
                </div>
                <Prazo
                  dataLimite={a.dataLimite}
                  vencido={a.vencido}
                  className="col-start-2 lg:col-start-auto"
                />
              </li>
            ))}
          </ol>
          <Link
            to={urlLista(projetoId, { status: STATUS_NAO_ENCERRADOS, ordenarPor: 'severidade' })}
            className={cn(
              'flex items-center justify-between px-5 py-3.5 text-sm font-semibold text-primary transition-colors duration-150 hover:bg-accent',
              foco,
            )}
          >
            {resto > 0
              ? `Ver os ${dados.totalAbertos} abertos na lista`
              : 'Abrir na lista de achados'}
            <ArrowRightIcon className="size-4" />
          </Link>
        </>
      )}
    </section>
  )
}

function Severidades({ dados, projetoId }: { dados: Indicadores; projetoId?: string }) {
  const abertos = dados.abertosPorSeveridade
  const total = dados.totalAbertos
  return (
    <section aria-labelledby="titulo-severidade" className="border-t border-input pt-4">
      <h2 id="titulo-severidade" className="text-base font-bold">
        Abertos por severidade
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        <span className="font-semibold text-foreground" data-testid="total-abertos">
          {total}
        </span>{' '}
        de <span data-testid="total-registrados">{dados.total}</span> registrados
      </p>
      {total > 0 && (
        <div aria-hidden className="mt-4 flex h-2.5 gap-[2px] overflow-hidden rounded-full">
          {SEVERIDADES.filter((s) => abertos[s] > 0).map((s) => (
            <span
              key={s}
              data-segmento={s}
              className={COR_SEVERIDADE[s]}
              style={{ flexGrow: abertos[s] }}
            />
          ))}
        </div>
      )}
      <ul className="mt-3 -mx-2">
        {SEVERIDADES.map((s) => (
          <li key={s}>
            <Link
              to={urlLista(projetoId, { severidade: s, status: STATUS_NAO_ENCERRADOS })}
              aria-label={`${ROTULOS_SEVERIDADE[s]}: ${abertos[s]} abertos`}
              className={cn(
                'flex items-center justify-between rounded-md px-2 py-1.5 transition-colors duration-150 hover:bg-muted',
                abertos[s] === 0 && 'text-muted-foreground',
                foco,
              )}
            >
              <SeloSeveridade
                severidade={s}
                quantidade={abertos[s]}
                className="w-full justify-between [&>span:last-child]:ml-auto"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

const CICLO: { status: StatusAchado[]; rotulo: string }[] = [
  { status: ['Aberto'], rotulo: ROTULOS_STATUS.Aberto },
  { status: ['EmCorrecao'], rotulo: ROTULOS_STATUS.EmCorrecao },
  { status: ['AguardandoVerificacao'], rotulo: ROTULOS_STATUS.AguardandoVerificacao },
  { status: ['Corrigido', 'FalsoPositivo', 'RiscoAceito'], rotulo: 'Encerrados' },
]

function Ciclo({ dados, projetoId }: { dados: Indicadores; projetoId?: string }) {
  return (
    <section aria-labelledby="titulo-ciclo" className="border-t border-input pt-4">
      <h2 id="titulo-ciclo" className="text-base font-bold">
        Ciclo de correção
      </h2>
      <ol className="mt-3 -mx-2">
        {CICLO.map((etapa, i) => {
          const qtd = etapa.status.reduce((a, s) => a + dados.porStatus[s], 0)
          const ultimo = i === CICLO.length - 1
          return (
            <li key={etapa.rotulo} className="relative">
              {!ultimo && (
                <span
                  aria-hidden
                  className="absolute top-6 bottom-[-6px] left-[13px] w-px bg-input"
                />
              )}
              <Link
                to={urlLista(projetoId, { status: etapa.status })}
                className={cn(
                  'relative grid grid-cols-[12px_minmax(0,1fr)_auto] items-start gap-x-3 rounded-md px-2 py-2 transition-colors duration-150 hover:bg-muted',
                  foco,
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    'mt-1 size-3 rounded-full border-2 border-foreground bg-card',
                    ultimo && 'bg-foreground',
                  )}
                />
                <span className="min-w-0">
                  <span className="block text-[15px]">{etapa.rotulo}</span>
                  {etapa.status.length > 1 && (
                    <span className="block text-[13px] text-muted-foreground">
                      {plural(dados.porStatus.Corrigido, 'corrigido', 'corrigidos')},{' '}
                      {plural(dados.porStatus.FalsoPositivo, 'falso positivo', 'falsos positivos')},{' '}
                      {dados.porStatus.RiscoAceito} risco aceito
                    </span>
                  )}
                </span>
                <span className="text-[15px] font-bold tabular-nums" data-etapa={etapa.rotulo}>
                  {qtd}
                </span>
              </Link>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function Projetos({ projetos }: { projetos: Projeto[] }) {
  return (
    <section aria-labelledby="titulo-projetos" className="border-t border-input pt-4">
      <div className="flex items-baseline justify-between">
        <h2 id="titulo-projetos" className="text-base font-bold">
          Projetos
        </h2>
        <Link
          to="/projetos"
          className="rounded-sm text-sm font-semibold text-primary hover:underline"
        >
          Todos
        </Link>
      </div>
      <ul className="mt-3 -mx-2">
        {projetos.map((p) => (
          <li key={p.id}>
            <Link
              to={`/projetos/${p.id}`}
              className={cn(
                'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1.5 rounded-md px-2 py-2 transition-colors duration-150 hover:bg-muted',
                foco,
              )}
            >
              <span className="truncate text-[15px]">{p.nome}</span>
              <span className="text-sm text-muted-foreground tabular-nums">
                {plural(p.totalAbertos, 'aberto', 'abertos')}
              </span>
              <span
                aria-hidden
                className="col-span-2 flex h-1.5 gap-[2px] overflow-hidden rounded-full bg-muted"
              >
                {SEVERIDADES.filter((s) => p.abertosPorSeveridade[s] > 0).map((s) => (
                  <span
                    key={s}
                    className={COR_SEVERIDADE[s]}
                    style={{ flexGrow: p.abertosPorSeveridade[s] }}
                  />
                ))}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function PainelIndicadores({
  dados,
  projetoId,
  projetos,
}: {
  dados: Indicadores
  projetoId?: string
  projetos?: Projeto[]
}) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
      <p
        data-testid="resumo"
        className="max-w-[80ch] text-[16px] leading-relaxed text-foreground lg:col-span-2"
      >
        {dados.resumo.join(' ')}
      </p>
      <Fila dados={dados} projetoId={projetoId} />
      <aside className="grid gap-7 lg:pt-1">
        <Severidades dados={dados} projetoId={projetoId} />
        <Ciclo dados={dados} projetoId={projetoId} />
        {projetos && projetos.length > 0 && <Projetos projetos={projetos} />}
      </aside>
    </div>
  )
}
