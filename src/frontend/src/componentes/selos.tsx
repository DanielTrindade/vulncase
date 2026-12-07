import { BanIcon, CheckIcon, ShieldAlertIcon } from 'lucide-react'
import {
  ROTULOS_SEVERIDADE,
  ROTULOS_STATUS,
  type Severidade,
  type StatusAchado,
} from '@vulncase/compartilhado'
import { cn } from '@/lib/utils'

export const COR_SEVERIDADE: Record<Severidade, string> = {
  Critica: 'bg-sev-critica',
  Alta: 'bg-sev-alta',
  Media: 'bg-sev-media',
  Baixa: 'bg-sev-baixa',
  Informativa: 'bg-sev-informativa',
}

const CONTORNO: Record<Severidade, string> = {
  Critica: 'border-sev-critica',
  Alta: 'border-sev-alta',
  Media: 'border-sev-media',
  Baixa: 'border-sev-baixa',
  Informativa: 'border-sev-informativa',
}

const PULSEIRA: Record<Severidade, string> = {
  Critica: 'bg-sev-critica text-sev-critica-texto',
  Alta: 'bg-sev-alta text-sev-alta-texto',
  Media: 'bg-sev-media text-sev-media-texto',
  Baixa: 'bg-sev-baixa text-sev-baixa-texto',
  Informativa: 'bg-sev-informativa text-sev-informativa-texto',
}

export function Pulseira({
  severidade,
  tamanho = 'normal',
  encerrado = false,
  className,
}: {
  severidade: Severidade
  tamanho?: 'normal' | 'grande'
  encerrado?: boolean
  className?: string
}) {
  return (
    <span
      data-severidade={severidade}
      className={cn(
        'inline-flex items-center justify-center rounded-full border-2 font-bold tracking-[0.06em] whitespace-nowrap uppercase',
        tamanho === 'grande'
          ? 'h-7 min-w-24 px-3.5 text-[13px]'
          : 'h-[22px] min-w-[88px] px-2.5 text-[11px]',
        encerrado
          ? cn('bg-transparent text-foreground', CONTORNO[severidade])
          : cn('border-transparent', PULSEIRA[severidade]),
        className,
      )}
    >
      {ROTULOS_SEVERIDADE[severidade]}
    </span>
  )
}

export function SeloSeveridade({
  severidade,
  quantidade,
  className,
}: {
  severidade: Severidade
  quantidade?: number
  className?: string
}) {
  return (
    <span
      data-severidade={severidade}
      className={cn('inline-flex items-center gap-2 text-sm whitespace-nowrap', className)}
    >
      <span aria-hidden className={cn('h-2.5 w-4 rounded-full', COR_SEVERIDADE[severidade])} />
      {ROTULOS_SEVERIDADE[severidade]}
      {quantidade !== undefined && <span className="font-semibold tabular-nums">{quantidade}</span>}
    </span>
  )
}

const PASSO: Partial<Record<StatusAchado, number>> = {
  Aberto: 1,
  EmCorrecao: 2,
  AguardandoVerificacao: 3,
}

const ICONE_ENCERRADO = {
  Corrigido: CheckIcon,
  FalsoPositivo: BanIcon,
  RiscoAceito: ShieldAlertIcon,
} as const

/** Etapa do ciclo: texto com marcador de progresso; nunca usa as cores de severidade. */
export function SeloStatus({ status, className }: { status: StatusAchado; className?: string }) {
  const passo = PASSO[status]
  const Icone = passo === undefined ? ICONE_ENCERRADO[status as keyof typeof ICONE_ENCERRADO] : null
  return (
    <span
      data-status={status}
      className={cn(
        'inline-flex items-center gap-2 text-sm whitespace-nowrap',
        passo === undefined && 'text-muted-foreground',
        className,
      )}
    >
      {passo !== undefined ? (
        <span aria-hidden className="flex gap-[3px]">
          {[1, 2, 3].map((i) => (
            <span
              key={i}
              className={cn(
                'size-[7px] rounded-full border border-foreground/70',
                i <= passo && 'border-foreground bg-foreground',
              )}
            />
          ))}
        </span>
      ) : (
        Icone && <Icone aria-hidden className="size-3.5" />
      )}
      {ROTULOS_STATUS[status]}
    </span>
  )
}

const DIA = 24 * 60 * 60 * 1000

// O dia corrente é o de UTC, o mesmo que o back-end usa para marcar o achado como vencido;
// com o dia local, depois das 20h em Manaus um achado vencido aparecia como "há 0 dias".
export function diasAtePrazo(data: string | null, agora = new Date()): number | null {
  if (!data) return null
  const inicio = Date.UTC(agora.getUTCFullYear(), agora.getUTCMonth(), agora.getUTCDate())
  return Math.round((Date.parse(`${data}T00:00:00Z`) - inicio) / DIA)
}

/** Prazo relativo, como na triagem: quanto falta ou há quanto tempo venceu. */
export function Prazo({
  dataLimite,
  vencido,
  encerrado = false,
  className,
}: {
  dataLimite: string | null
  vencido: boolean
  encerrado?: boolean
  className?: string
}) {
  const dias = diasAtePrazo(dataLimite)
  if (dias === null)
    return <span className={cn('text-muted-foreground', className)}>Sem prazo</span>
  const texto = encerrado
    ? null
    : vencido
      ? `Vencido há ${Math.abs(dias)} ${Math.abs(dias) === 1 ? 'dia' : 'dias'}`
      : dias === 0
        ? 'Vence hoje'
        : `Vence em ${dias} ${dias === 1 ? 'dia' : 'dias'}`
  const data = new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' }).format(
    new Date(`${dataLimite}T00:00:00Z`),
  )
  return (
    <span className={cn('grid leading-tight whitespace-nowrap tabular-nums', className)}>
      {texto && (
        <span
          className={cn(
            'text-sm',
            vencido ? 'font-bold text-destructive' : dias <= 7 && 'font-semibold',
          )}
        >
          {texto}
        </span>
      )}
      <span className={cn(texto ? 'text-xs text-muted-foreground' : 'text-sm')}>{data}</span>
    </span>
  )
}

export function SeloVencido({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex h-[22px] items-center rounded-full border border-destructive/40 px-2.5 text-xs font-bold text-destructive',
        className,
      )}
    >
      Vencido
    </span>
  )
}
