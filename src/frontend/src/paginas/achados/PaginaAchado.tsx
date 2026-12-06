import { useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import {
  BanIcon,
  CheckIcon,
  ExternalLinkIcon,
  PencilIcon,
  RotateCcwIcon,
  ShieldAlertIcon,
  TriangleAlertIcon,
} from 'lucide-react'
import { ROTULOS_ORIGEM, ROTULOS_STATUS, type StatusAchado } from '@vulncase/compartilhado'
import { useAchado, type Achado } from '@/api/achados'
import { formatarDataHora } from '@/componentes/datas'
import { Carregando, MensagemErro } from '@/componentes/estado'
import { Prazo, Pulseira, SeloStatus } from '@/componentes/selos'
import { Alert, AlertDescription, AlertTitle } from '@/componentes/ui/alert'
import { Button } from '@/componentes/ui/button'
import { cn } from '@/lib/utils'
import { DialogoTransicao } from './DialogoTransicao'
import { Evidencias } from './Evidencias'
import { Historico } from './Historico'
import { Responsavel } from './Responsavel'

type Acao = Achado['acoes']['transicoes'][number]

const AVANCO: Partial<Record<StatusAchado, StatusAchado>> = {
  Aberto: 'EmCorrecao',
  EmCorrecao: 'AguardandoVerificacao',
  AguardandoVerificacao: 'Corrigido',
}

const ETAPAS: StatusAchado[] = ['Aberto', 'EmCorrecao', 'AguardandoVerificacao']

const ICONE_FIM = { Corrigido: CheckIcon, FalsoPositivo: BanIcon, RiscoAceito: ShieldAlertIcon }

function CicloDoAchado({ status }: { status: StatusAchado }) {
  const encerrado = !ETAPAS.includes(status)
  const atual = encerrado ? 3 : ETAPAS.indexOf(status)
  const etapas = [
    ...ETAPAS.map((s) => ROTULOS_STATUS[s]),
    encerrado ? ROTULOS_STATUS[status] : 'Encerrado',
  ]
  const IconeFim = encerrado ? ICONE_FIM[status as keyof typeof ICONE_FIM] : CheckIcon
  return (
    <ol aria-label="Ciclo de correção" className="grid min-w-0 flex-1 grid-cols-4">
      {etapas.map((rotulo, i) => {
        const feito = i < atual
        const agora = i === atual
        return (
          <li
            key={rotulo}
            aria-current={agora ? 'step' : undefined}
            className="relative min-w-0 pr-2"
          >
            {i < etapas.length - 1 && (
              <span
                aria-hidden
                className={cn(
                  'absolute top-[11px] right-0 left-6 h-0.5',
                  feito ? 'bg-foreground' : 'bg-input',
                )}
              />
            )}
            <span
              aria-hidden
              className={cn(
                'relative flex size-6 items-center justify-center rounded-full border-2',
                feito && 'border-foreground bg-foreground text-background',
                agora &&
                  !encerrado &&
                  'border-primary bg-primary text-primary-foreground ring-4 ring-primary/20',
                agora && encerrado && 'border-foreground bg-foreground text-background',
                !feito && !agora && 'border-input bg-card',
              )}
            >
              {feito && <CheckIcon className="size-3.5" strokeWidth={3} />}
              {agora && encerrado && <IconeFim className="size-3.5" strokeWidth={2.5} />}
              {agora && !encerrado && (
                <span className="size-2 rounded-full bg-primary-foreground" />
              )}
            </span>
            <span
              className={cn(
                'mt-2 block text-[13px] leading-snug sm:text-sm',
                agora ? 'font-bold' : feito ? 'text-foreground' : 'text-muted-foreground',
              )}
            >
              {rotulo}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

function Texto({
  titulo,
  children,
  mono = false,
}: {
  titulo: string
  children: string | null
  mono?: boolean
}) {
  if (!children) return null
  return (
    <section>
      <h2 className="mb-1.5 text-[15px] font-bold">{titulo}</h2>
      <p
        className={cn(
          'texto-pre max-w-[72ch] text-[15px] leading-relaxed',
          mono && 'rounded-md bg-muted px-3.5 py-3 font-mono text-[13px] leading-6',
        )}
      >
        {children}
      </p>
    </section>
  )
}

function Item({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  return (
    <div className="grid gap-0.5">
      <dt className="text-[13px] text-muted-foreground">{rotulo}</dt>
      <dd className="text-[15px]">{children}</dd>
    </div>
  )
}

function mensagemSemAcao(a: Achado): string {
  if (a.encerradoEm) return `Encerrado em ${formatarDataHora(a.encerradoEm)}.`
  if (a.projeto.arquivado) return 'O projeto está arquivado; o achado não aceita mudanças.'
  if (a.status === 'Aberto' && !a.responsavel) return 'Aguardando a atribuição de um responsável.'
  if (a.status === 'EmCorrecao') return `Em correção com ${a.responsavel?.nome ?? 'o responsável'}.`
  if (a.status === 'AguardandoVerificacao') return 'Aguardando a verificação de um analista.'
  return 'Nenhuma ação disponível para o seu papel nesta etapa.'
}

export function PaginaAchado() {
  const { id } = useParams()
  const achado = useAchado(id)
  const [acao, setAcao] = useState<Acao | null>(null)
  const [conflito, setConflito] = useState(false)

  if (achado.isPending) return <Carregando />
  if (achado.isError) return <MensagemErro erro={achado.error} />
  const a = achado.data
  const destinoPrincipal = AVANCO[a.status]
  const encerrado = a.encerradoEm !== null

  async function recarregar() {
    await achado.refetch()
    setConflito(false)
  }

  return (
    <>
      <header className="mb-5 flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
        <div className="min-w-0">
          <div className="mb-1.5 flex items-center gap-2 text-sm text-muted-foreground">
            <Link
              to={`/projetos/${a.projeto.id}`}
              className="hover:text-foreground hover:underline"
            >
              {a.projeto.nome}
            </Link>
            <span aria-hidden>/</span>
            <span className="font-mono text-foreground" data-testid="codigo-achado">
              {a.codigo}
            </span>
          </div>
          <h1 className="titulo-achado max-w-[52ch] text-[28px] leading-tight font-bold tracking-[-0.015em] [overflow-wrap:anywhere]">
            {a.titulo}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Pulseira severidade={a.severidade} tamanho="grande" />
            <SeloStatus status={a.status} />
            {!encerrado && a.dataLimite && (
              <Prazo
                dataLimite={a.dataLimite}
                vencido={a.vencido}
                className="grid-flow-col items-baseline gap-2"
              />
            )}
            <span
              className={cn(
                'text-sm lg:hidden',
                a.responsavel || encerrado
                  ? 'text-muted-foreground'
                  : 'font-semibold text-destructive',
              )}
            >
              {a.responsavel ? `Responsável: ${a.responsavel.nome}` : 'Sem responsável'}
            </span>
          </div>
        </div>
        {a.acoes.editar && (
          <Button asChild variant="outline">
            <Link to={`/achados/${a.id}/editar`}>
              <PencilIcon />
              Editar
            </Link>
          </Button>
        )}
      </header>

      {conflito && (
        <Alert className="mb-5">
          <TriangleAlertIcon />
          <AlertTitle>Outra pessoa alterou este achado</AlertTitle>
          <AlertDescription>
            <p>Recarregue para ver a versão atual antes de tentar de novo.</p>
            <Button variant="outline" size="sm" className="mt-2" onClick={() => void recarregar()}>
              <RotateCcwIcon />
              Recarregar
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <section
        aria-label="Etapa e próxima ação"
        className="mb-5 flex flex-col gap-5 rounded-lg border bg-card p-5 lg:flex-row lg:items-center lg:gap-8"
      >
        <CicloDoAchado status={a.status} />
        <div className="grid gap-2 lg:w-[340px] lg:shrink-0 lg:border-l lg:pl-8">
          {a.acoes.transicoes.length > 0 ? (
            <>
              <span className="text-[13px] text-muted-foreground">Próxima ação</span>
              <div className="flex flex-wrap gap-2" data-testid="acoes-achado">
                {a.acoes.transicoes.map((t) => (
                  <Button
                    key={t.destino}
                    variant={t.destino === destinoPrincipal ? 'default' : 'outline'}
                    onClick={() => setAcao(t)}
                  >
                    {t.rotulo}
                  </Button>
                ))}
              </div>
            </>
          ) : (
            <p className="text-[15px] text-muted-foreground" data-testid="acoes-achado">
              {mensagemSemAcao(a)}
            </p>
          )}
        </div>
      </section>

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 divide-y rounded-lg border bg-card">
          <article className="grid gap-6 p-5 md:p-6">
            <Texto titulo="Descrição">{a.descricao}</Texto>
            <Texto titulo="Impacto">{a.impacto}</Texto>
            <Texto titulo="Passos de reprodução" mono>
              {a.passosReproducao}
            </Texto>
            <Texto titulo="Correção proposta">{a.correcaoProposta}</Texto>
          </article>
          <Evidencias achado={a} />
          <section className="p-5 md:p-6">
            <h2 className="mb-4 text-base font-bold">Evolução</h2>
            <Historico achadoId={a.id} podeComentar={a.acoes.comentar} />
          </section>
        </div>

        <aside className="rounded-lg border bg-card lg:sticky lg:top-20">
          <section className="border-b p-5">
            <h2 className="mb-2 text-[13px] text-muted-foreground">Responsável</h2>
            <Responsavel
              key={`${a.versao}-${a.responsavel?.id ?? ''}`}
              achado={a}
              aoConflito={() => setConflito(true)}
            />
          </section>
          <dl className="grid gap-4 border-b p-5">
            <Item rotulo="Data-limite">
              <Prazo dataLimite={a.dataLimite} vencido={a.vencido} encerrado={encerrado} />
              {a.dataLimiteManual && (
                <span className="block text-[13px] text-muted-foreground">
                  Ajustada manualmente
                </span>
              )}
            </Item>
            <Item rotulo="Localização">
              <span className="font-mono text-[13px] [overflow-wrap:anywhere]">
                {a.localizacao}
              </span>
            </Item>
            {a.ativo && (
              <Item rotulo="Ativo">
                {a.ativo.nome}
                <span className="block truncate font-mono text-xs text-muted-foreground">
                  {a.ativo.identificador}
                </span>
              </Item>
            )}
            <Item rotulo="Origem">{ROTULOS_ORIGEM[a.origem]}</Item>
            <Item rotulo="Categoria OWASP">
              {a.categoriaOwasp
                ? `${a.categoriaOwasp.codigo}:${a.categoriaOwasp.versao} ${a.categoriaOwasp.nome}`
                : 'Não classificado'}
            </Item>
            {(a.cweId || a.cveId || a.notaCvss !== null) && (
              <Item rotulo="Referências">
                <span className="flex flex-wrap gap-x-3 gap-y-1">
                  {a.cweId && (
                    <a
                      href={`https://cwe.mitre.org/data/definitions/${a.cweId}.html`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[13px] text-primary hover:underline"
                    >
                      CWE-{a.cweId}
                      <ExternalLinkIcon className="size-3" />
                    </a>
                  )}
                  {a.cveId && <span className="font-mono text-[13px]">{a.cveId}</span>}
                  {a.notaCvss !== null && (
                    <span className="text-[13px]">CVSS {a.notaCvss.toFixed(1)}</span>
                  )}
                </span>
              </Item>
            )}
          </dl>
          <dl className="grid gap-1 p-5 text-[13px] text-muted-foreground">
            <div>
              Registrado por <span className="text-foreground">{a.registradoPor.nome}</span> em{' '}
              {formatarDataHora(a.criadoEm)}
            </div>
            <div>Atualizado em {formatarDataHora(a.atualizadoEm)}</div>
          </dl>
        </aside>
      </div>

      <DialogoTransicao
        achado={a}
        acao={acao}
        aoFechar={() => setAcao(null)}
        aoConflito={() => setConflito(true)}
      />
    </>
  )
}
