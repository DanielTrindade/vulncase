import { useState, type FormEvent, type ReactNode } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  SearchIcon,
  XIcon,
} from 'lucide-react'
import {
  ROTULOS_SEVERIDADE,
  ROTULOS_STATUS,
  SEVERIDADES,
  STATUS_ACHADO,
  STATUS_NAO_ENCERRADOS,
  type CampoOrdenacao,
} from '@vulncase/compartilhado'
import { useAchados, useCategoriasOwasp } from '@/api/achados'
import { useAtivos, useProjetos } from '@/api/projetos'
import { useResponsaveis } from '@/api/usuarios'
import { useSessao, useUsuario } from '@/auth/sessao'
import { CabecalhoPagina } from '@/componentes/cabecalho'
import { formatarDia } from '@/componentes/datas'
import { MensagemErro, Vazio } from '@/componentes/estado'
import { RegistrarAchado } from '@/componentes/registrar-achado'
import { Prazo, Pulseira, SeloStatus } from '@/componentes/selos'
import { Button } from '@/componentes/ui/button'
import { Input } from '@/componentes/ui/input'
import { Skeleton } from '@/componentes/ui/skeleton'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/componentes/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/componentes/ui/table'
import { cn } from '@/lib/utils'
import { consultaDaUrl, ordenacaoDaUrl } from './filtros-url'

const TODOS = '__todos'

function FiltroSelect({
  rotulo,
  valor,
  aoMudar,
  opcoes,
  largura = 'w-[200px]',
}: {
  rotulo: string
  valor: string
  aoMudar: (v: string) => void
  opcoes: { valor: string; rotulo: ReactNode }[]
  largura?: string
}) {
  const ativo = valor !== TODOS
  return (
    <div>
      <Select value={valor} onValueChange={aoMudar}>
        <SelectTrigger
          aria-label={rotulo}
          className={cn('bg-card', largura, ativo && 'border-primary bg-accent font-semibold')}
        >
          <span className="text-muted-foreground">{rotulo}:</span>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {opcoes.map((o) => (
            <SelectItem key={o.valor} value={o.valor}>
              {o.rotulo}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function Alternancia({
  ativo,
  aoAlternar,
  children,
}: {
  ativo: boolean
  aoAlternar: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={ativo}
      onClick={aoAlternar}
      className={cn(
        'pressionavel inline-flex h-8 items-center gap-2 rounded-full border px-3 text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50',
        ativo
          ? 'border-primary bg-accent font-semibold text-accent-foreground'
          : 'border-input bg-card text-foreground hover:border-foreground/40',
      )}
    >
      {children}
    </button>
  )
}

function CampoBusca({ inicial, aoBuscar }: { inicial: string; aoBuscar: (texto: string) => void }) {
  const [busca, setBusca] = useState(inicial)
  function aoEnviar(e: FormEvent) {
    e.preventDefault()
    aoBuscar(busca.trim())
  }
  return (
    <form onSubmit={aoEnviar} role="search" className="relative min-w-[240px] flex-1">
      <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        placeholder="Buscar por título ou código, ex.: WEB-0007"
        aria-label="Buscar por título ou código"
        maxLength={100}
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        className="bg-card pl-9"
      />
    </form>
  )
}

interface Visao {
  id: string
  rotulo: string
  params: Record<string, string | readonly string[]>
  so?: 'gestor'
}

const STATUS_ENCERRADOS = STATUS_ACHADO.filter(
  (s) => !(STATUS_NAO_ENCERRADOS as readonly string[]).includes(s),
)

const VISOES: Visao[] = [
  {
    id: 'abertos',
    rotulo: 'Abertos',
    params: { status: STATUS_NAO_ENCERRADOS, ordenarPor: 'severidade' },
  },
  { id: 'vencidos', rotulo: 'Vencidos', params: { vencido: 'true', ordenarPor: 'severidade' } },
  {
    id: 'sem-responsavel',
    rotulo: 'Sem responsável',
    params: { status: STATUS_NAO_ENCERRADOS, semResponsavel: 'true', ordenarPor: 'severidade' },
    so: 'gestor',
  },
  { id: 'encerrados', rotulo: 'Encerrados', params: { status: STATUS_ENCERRADOS } },
  { id: 'todos', rotulo: 'Todos', params: {} },
]

const CHAVES_VISAO = ['status', 'vencido', 'semResponsavel'] as const

function assinatura(get: (k: string) => string[]) {
  return CHAVES_VISAO.map((k) => `${k}=${[...get(k)].sort().join(',')}`).join('&')
}

function CabecalhoOrdenavel({
  campo,
  atual,
  ordem,
  aoOrdenar,
  children,
  className,
}: {
  campo: CampoOrdenacao
  atual: CampoOrdenacao
  ordem: 'asc' | 'desc'
  aoOrdenar: (campo: CampoOrdenacao, ordem: 'asc' | 'desc') => void
  children: ReactNode
  className?: string
}) {
  const ativo = atual === campo
  const proxima = ativo
    ? ordem === 'desc'
      ? 'asc'
      : 'desc'
    : campo === 'dataLimite'
      ? 'asc'
      : 'desc'
  const Seta = ordem === 'desc' ? ArrowDownIcon : ArrowUpIcon
  return (
    <TableHead
      aria-sort={ativo ? (ordem === 'desc' ? 'descending' : 'ascending') : undefined}
      className={className}
    >
      <button
        type="button"
        onClick={() => aoOrdenar(campo, proxima)}
        className={cn(
          '-mx-1.5 inline-flex items-center gap-1 rounded-sm px-1.5 py-1 outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50',
          ativo ? 'font-bold text-foreground' : 'text-muted-foreground',
        )}
      >
        {children}
        {ativo && <Seta className="size-3.5" />}
      </button>
    </TableHead>
  )
}

function LinhasCarregando() {
  return Array.from({ length: 6 }, (_, i) => (
    <TableRow key={i}>
      <TableCell className="hidden pl-5 sm:table-cell">
        <Skeleton className="h-[22px] w-[88px] rounded-full" />
      </TableCell>
      <TableCell>
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="mt-1.5 h-3 w-1/3" />
      </TableCell>
      <TableCell className="hidden md:table-cell">
        <Skeleton className="h-4 w-28" />
      </TableCell>
      <TableCell className="hidden md:table-cell">
        <Skeleton className="h-4 w-32" />
      </TableCell>
      <TableCell className="hidden md:table-cell">
        <Skeleton className="h-4 w-24" />
      </TableCell>
      <TableCell className="hidden pr-5 lg:table-cell">
        <Skeleton className="h-4 w-20" />
      </TableCell>
    </TableRow>
  ))
}

export function PaginaAchados() {
  const usuario = useUsuario()
  const { temPapel } = useSessao()
  const navegar = useNavigate()
  const gestor = temPapel('Analista', 'Administrador')
  const [params, setParams] = useSearchParams()
  const consulta = consultaDaUrl(params)
  const achados = useAchados(consulta)
  const projetos = useProjetos(false)
  const categorias = useCategoriasOwasp()
  const responsaveis = useResponsaveis(gestor)
  const ativos = useAtivos(params.get('projetoId') ?? undefined)
  const { campo, ordem } = ordenacaoDaUrl(params)

  function alterar(mudancas: Record<string, string | string[] | null>, manterPagina = false) {
    const novo = new URLSearchParams(params)
    for (const [nome, valor] of Object.entries(mudancas)) {
      novo.delete(nome)
      if (valor === null) continue
      for (const v of Array.isArray(valor) ? valor : [valor])
        if (v !== '' && v !== TODOS) novo.append(nome, v)
    }
    if (!manterPagina) novo.delete('pagina')
    setParams(novo)
  }

  function alternar(nome: 'status' | 'severidade', valor: string) {
    const atuais = params.getAll(nome)
    alterar({
      [nome]: atuais.includes(valor) ? atuais.filter((v) => v !== valor) : [...atuais, valor],
    })
  }

  function aplicarVisao(v: Visao) {
    const novo = new URLSearchParams(params)
    for (const k of [...CHAVES_VISAO, 'ordenarPor', 'ordem', 'pagina']) novo.delete(k)
    for (const [k, valor] of Object.entries(v.params))
      for (const x of Array.isArray(valor) ? valor : [valor]) novo.append(k, x)
    setParams(novo)
  }

  const meus = params.get('responsavelId') === usuario.id
  const temFiltro = [...params.keys()].some(
    (k) => !['ordenarPor', 'ordem', 'pagina', 'tamanhoPagina'].includes(k),
  )
  const valorResponsavel =
    params.get('semResponsavel') === 'true' ? '__sem' : (params.get('responsavelId') ?? TODOS)
  const atual = assinatura((k) => params.getAll(k))
  const visaoAtiva = VISOES.find(
    (v) =>
      assinatura((k) => {
        const x = v.params[k]
        return x === undefined ? [] : Array.isArray(x) ? [...x] : [x as string]
      }) === atual,
  )
  const total = achados.data?.total

  return (
    <>
      <CabecalhoPagina
        titulo={meus ? 'Meus achados' : 'Achados'}
        descricao={
          total === undefined
            ? 'Consulte e filtre os achados dos projetos ativos.'
            : meus
              ? `${total} ${total === 1 ? 'achado atribuído' : 'achados atribuídos'} a você`
              : `${total} ${total === 1 ? 'achado encontrado' : 'achados encontrados'}`
        }
        acoes={gestor ? <RegistrarAchado /> : undefined}
      />

      <nav aria-label="Visões" className="mb-4 flex gap-1 overflow-x-auto border-b">
        {VISOES.filter((v) => !v.so || gestor).map((v) => {
          const ativa = visaoAtiva?.id === v.id
          return (
            <button
              key={v.id}
              type="button"
              aria-current={ativa ? 'true' : undefined}
              onClick={() => aplicarVisao(v)}
              className={cn(
                '-mb-px shrink-0 border-b-[3px] px-3 pt-1 pb-2.5 text-[15px] outline-none transition-colors duration-150 focus-visible:ring-[3px] focus-visible:ring-ring/50',
                ativa
                  ? 'border-primary font-bold text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground',
              )}
            >
              {v.rotulo}
            </button>
          )
        })}
      </nav>

      <section aria-label="Filtros" className="mb-5 grid gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <CampoBusca
            key={params.get('busca') ?? ''}
            inicial={params.get('busca') ?? ''}
            aoBuscar={(texto) => alterar({ busca: texto || null })}
          />
          <FiltroSelect
            rotulo="Projeto"
            valor={params.get('projetoId') ?? TODOS}
            aoMudar={(v) => alterar({ projetoId: v, ativoId: null })}
            largura="w-auto min-w-[200px] max-w-[280px]"
            opcoes={[
              { valor: TODOS, rotulo: 'Todos' },
              ...(projetos.data ?? []).map((p) => ({ valor: p.id, rotulo: p.nome })),
            ]}
          />
          {params.get('projetoId') && (ativos.data?.length ?? 0) > 0 && (
            <FiltroSelect
              rotulo="Ativo"
              valor={params.get('ativoId') ?? TODOS}
              aoMudar={(v) => alterar({ ativoId: v })}
              largura="w-auto min-w-[160px]"
              opcoes={[
                { valor: TODOS, rotulo: 'Todos' },
                ...(ativos.data ?? []).map((a) => ({ valor: a.id, rotulo: a.nome })),
              ]}
            />
          )}
          {gestor && (
            <FiltroSelect
              rotulo="Responsável"
              valor={valorResponsavel}
              aoMudar={(v) =>
                v === '__sem'
                  ? alterar({ responsavelId: null, semResponsavel: 'true' })
                  : alterar({ responsavelId: v, semResponsavel: null })
              }
              largura="w-auto min-w-[200px]"
              opcoes={[
                { valor: TODOS, rotulo: 'Qualquer' },
                { valor: '__sem', rotulo: 'Sem responsável' },
                ...(responsaveis.data ?? []).map((u) => ({ valor: u.id, rotulo: u.nome })),
              ]}
            />
          )}
          <FiltroSelect
            rotulo="OWASP"
            valor={params.get('categoriaOwaspId') ?? TODOS}
            aoMudar={(v) => alterar({ categoriaOwaspId: v })}
            largura="w-auto min-w-[160px] max-w-[300px]"
            opcoes={[
              { valor: TODOS, rotulo: 'Todas' },
              ...(categorias.data ?? []).map((c) => ({
                valor: String(c.id),
                rotulo: `${c.codigo}:${c.versao} ${c.nome}`,
              })),
            ]}
          />
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Severidade">
            {SEVERIDADES.map((s) => {
              const ativo = params.getAll('severidade').includes(s)
              return (
                <button
                  key={s}
                  type="button"
                  aria-pressed={ativo}
                  aria-label={`Severidade ${ROTULOS_SEVERIDADE[s]}`}
                  onClick={() => alternar('severidade', s)}
                  className="pressionavel rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  <Pulseira severidade={s} encerrado={!ativo} className="h-8 min-w-0 px-3.5" />
                </button>
              )
            })}
          </div>
          <span aria-hidden className="hidden h-5 w-px bg-border md:block" />
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Status">
            {STATUS_ACHADO.map((s) => (
              <Alternancia
                key={s}
                ativo={params.getAll('status').includes(s)}
                aoAlternar={() => alternar('status', s)}
              >
                {ROTULOS_STATUS[s]}
              </Alternancia>
            ))}
          </div>
          {temFiltro && (
            <Button variant="ghost" size="sm" className="ml-auto" onClick={() => setParams({})}>
              <XIcon />
              Limpar filtros
            </Button>
          )}
        </div>
      </section>

      {achados.isError ? (
        <MensagemErro erro={achados.error} titulo="Filtros inválidos ou erro na consulta" />
      ) : achados.data && achados.data.itens.length === 0 ? (
        <Vazio
          titulo={
            meus ? 'Nada atribuído a você com esses filtros' : 'Nenhum achado com esses filtros'
          }
          acao={
            temFiltro ? (
              <Button variant="outline" onClick={() => setParams({})}>
                Limpar filtros
              </Button>
            ) : undefined
          }
        >
          Troque de visão, ajuste ou limpe os filtros para ver mais resultados.
        </Vazio>
      ) : (
        <>
          <div
            className={cn(
              'overflow-hidden rounded-lg border bg-card transition-opacity duration-150',
              achados.isFetching && achados.data && 'opacity-60',
            )}
          >
            <Table>
              <TableHeader className="bg-muted/60">
                <TableRow className="hover:bg-transparent">
                  <CabecalhoOrdenavel
                    campo="severidade"
                    atual={campo}
                    ordem={ordem}
                    aoOrdenar={(c, o) => alterar({ ordenarPor: c, ordem: o }, true)}
                    className="hidden w-[120px] pl-5 sm:table-cell"
                  >
                    Severidade
                  </CabecalhoOrdenavel>
                  <TableHead className="pl-5 sm:pl-3">Achado</TableHead>
                  <TableHead className="hidden md:table-cell">Etapa</TableHead>
                  <TableHead className="hidden md:table-cell">Responsável</TableHead>
                  <CabecalhoOrdenavel
                    campo="dataLimite"
                    atual={campo}
                    ordem={ordem}
                    aoOrdenar={(c, o) => alterar({ ordenarPor: c, ordem: o }, true)}
                    className="hidden md:table-cell"
                  >
                    Prazo
                  </CabecalhoOrdenavel>
                  <CabecalhoOrdenavel
                    campo="criadoEm"
                    atual={campo}
                    ordem={ordem}
                    aoOrdenar={(c, o) => alterar({ ordenarPor: c, ordem: o }, true)}
                    className="hidden pr-5 lg:table-cell"
                  >
                    Registro
                  </CabecalhoOrdenavel>
                </TableRow>
              </TableHeader>
              <TableBody>
                {!achados.data ? (
                  <LinhasCarregando />
                ) : (
                  achados.data.itens.map((a) => {
                    const encerrado = !(STATUS_NAO_ENCERRADOS as readonly string[]).includes(
                      a.status,
                    )
                    return (
                      <TableRow
                        key={a.id}
                        data-codigo={a.codigo}
                        onClick={() => navegar(`/achados/${a.id}`)}
                        className={cn('cursor-pointer', encerrado && 'text-muted-foreground')}
                      >
                        <TableCell className="hidden py-3 pl-5 sm:table-cell">
                          <Pulseira severidade={a.severidade} encerrado={encerrado} />
                        </TableCell>
                        <TableCell className="py-3 pr-5 pl-5 whitespace-normal sm:pl-3 md:max-w-[420px] md:pr-3">
                          <Pulseira
                            severidade={a.severidade}
                            encerrado={encerrado}
                            className={cn('mb-1.5 sm:hidden', encerrado && 'text-muted-foreground')}
                          />
                          <Link
                            to={`/achados/${a.id}`}
                            onClick={(e) => e.stopPropagation()}
                            className="block rounded-sm text-[15px] font-semibold text-foreground outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50 md:truncate"
                          >
                            {a.titulo}
                          </Link>
                          <span className="block truncate text-[13px] text-muted-foreground">
                            <span className="font-mono">{a.codigo}</span> · {a.projeto.nome}
                          </span>
                          <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 md:hidden">
                            <SeloStatus status={a.status} />
                            {!encerrado && a.dataLimite && (
                              <Prazo
                                dataLimite={a.dataLimite}
                                vencido={a.vencido}
                                className="grid-flow-col items-baseline gap-2"
                              />
                            )}
                          </span>
                        </TableCell>
                        <TableCell className="hidden py-3 md:table-cell">
                          <SeloStatus status={a.status} />
                        </TableCell>
                        <TableCell className="hidden py-3 md:table-cell">
                          {a.responsavel?.nome ?? (
                            <span
                              className={cn(
                                encerrado
                                  ? 'text-muted-foreground'
                                  : 'font-semibold text-destructive',
                              )}
                            >
                              Sem responsável
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="hidden py-3 md:table-cell">
                          <Prazo
                            dataLimite={a.dataLimite}
                            vencido={a.vencido}
                            encerrado={encerrado}
                            className={cn(encerrado && 'text-muted-foreground')}
                          />
                        </TableCell>
                        <TableCell className="hidden py-3 pr-5 text-sm text-muted-foreground tabular-nums lg:table-cell">
                          {formatarDia(a.criadoEm)}
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </div>
          {achados.data && achados.data.totalPaginas > 1 && (
            <nav
              aria-label="Paginação"
              className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground"
            >
              <span data-testid="paginacao">
                Página {achados.data.pagina} de {achados.data.totalPaginas}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={achados.data.pagina <= 1}
                  onClick={() => alterar({ pagina: String(achados.data.pagina - 1) }, true)}
                >
                  <ChevronLeftIcon />
                  Anterior
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={achados.data.pagina >= achados.data.totalPaginas}
                  onClick={() => alterar({ pagina: String(achados.data.pagina + 1) }, true)}
                >
                  Próxima
                  <ChevronRightIcon />
                </Button>
              </div>
            </nav>
          )}
        </>
      )}
    </>
  )
}
