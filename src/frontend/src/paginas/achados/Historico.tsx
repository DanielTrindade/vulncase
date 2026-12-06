import {
  ROTULOS_SEVERIDADE,
  ROTULOS_STATUS,
  ROTULOS_ORIGEM,
  type Severidade,
  type StatusAchado,
  type OrigemAchado,
} from '@vulncase/compartilhado'
import { useState, type FormEvent } from 'react'
import {
  ArrowRightLeftIcon,
  CirclePlusIcon,
  MessageSquareIcon,
  PaperclipIcon,
  PencilLineIcon,
  UserRoundIcon,
  type LucideIcon,
} from 'lucide-react'
import type { TipoEvento } from '@vulncase/compartilhado'
import { mensagemDeErro } from '@/api/cliente'
import { useComentar, useHistorico, type EventoHistorico } from '@/api/achados'
import { formatarData } from '@/componentes/datas'
import { Carregando, MensagemErro } from '@/componentes/estado'
import { Button } from '@/componentes/ui/button'
import { FieldError } from '@/componentes/ui/field'
import { Spinner } from '@/componentes/ui/spinner'
import { Textarea } from '@/componentes/ui/textarea'
import { cn } from '@/lib/utils'

const ROTULOS_CAMPO: Record<string, string> = {
  titulo: 'título',
  descricao: 'descrição',
  origem: 'origem',
  severidade: 'severidade',
  localizacao: 'localização',
  impacto: 'impacto',
  passosReproducao: 'passos de reprodução',
  correcaoProposta: 'correção proposta',
  categoriaOwasp: 'categoria OWASP',
  cweId: 'CWE',
  cveId: 'CVE',
  notaCvss: 'nota CVSS',
  dataLimite: 'data-limite',
}

/** Campos de texto longo: o histórico mostra apenas que mudaram, não o conteúdo. */
const CAMPOS_LONGOS = new Set(['descricao', 'impacto', 'passosReproducao', 'correcaoProposta'])

function rotuloValor(campo: string | null, valor: string | null): string {
  if (valor === null || valor === '') return 'vazio'
  if (campo === 'status') return ROTULOS_STATUS[valor as StatusAchado] ?? valor
  if (campo === 'severidade') return ROTULOS_SEVERIDADE[valor as Severidade] ?? valor
  if (campo === 'origem') return ROTULOS_ORIGEM[valor as OrigemAchado] ?? valor
  if (campo === 'dataLimite') return formatarData(valor)
  return valor
}

function descrever(e: EventoHistorico): string {
  switch (e.tipo) {
    case 'Criacao':
      return `registrou o achado ${e.valorNovo ?? ''}`
    case 'Transicao':
      return `alterou o status de ${rotuloValor('status', e.valorAnterior)} para ${rotuloValor('status', e.valorNovo)}`
    case 'TrocaResponsavel':
      if (!e.valorNovo) return `removeu o responsável ${e.valorAnterior ?? ''}`
      if (!e.valorAnterior) return `atribuiu a ${e.valorNovo}`
      return `trocou o responsável de ${e.valorAnterior} para ${e.valorNovo}`
    case 'EdicaoCampo': {
      const campo = e.campo ?? ''
      const nome = ROTULOS_CAMPO[campo] ?? campo
      if (CAMPOS_LONGOS.has(campo)) return `editou ${nome}`
      return `alterou ${nome} de ${rotuloValor(campo, e.valorAnterior)} para ${rotuloValor(campo, e.valorNovo)}`
    }
    case 'EvidenciaAdicionada':
      return `anexou a evidência ${e.valorNovo ?? ''}`
    case 'EvidenciaRemovida':
      return `removeu a evidência ${e.valorAnterior ?? ''}`
    case 'Comentario':
      return 'comentou'
  }
}

const ICONES: Record<TipoEvento, LucideIcon> = {
  Criacao: CirclePlusIcon,
  Transicao: ArrowRightLeftIcon,
  TrocaResponsavel: UserRoundIcon,
  EdicaoCampo: PencilLineIcon,
  EvidenciaAdicionada: PaperclipIcon,
  EvidenciaRemovida: PaperclipIcon,
  Comentario: MessageSquareIcon,
}

/** Comentário (RF21): o texto vai para o histórico e é exibido como texto. */
function FormularioComentario({ achadoId }: { achadoId: string }) {
  const comentar = useComentar(achadoId)
  const [texto, setTexto] = useState('')
  async function aoEnviar(e: FormEvent) {
    e.preventDefault()
    if (!texto.trim()) return
    try {
      await comentar.mutateAsync(texto.trim())
      setTexto('')
    } catch {
      // A mensagem é exibida abaixo; o texto digitado é mantido.
    }
  }
  return (
    <form className="comentario-novo mt-4 grid gap-2" onSubmit={(e) => void aoEnviar(e)}>
      <label htmlFor="comentario" className="sr-only">
        Comentário
      </label>
      <Textarea
        id="comentario"
        rows={3}
        maxLength={4000}
        placeholder="Escreva um comentário para a equipe"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      {comentar.isError && <FieldError>{mensagemDeErro(comentar.error)}</FieldError>}
      <div>
        <Button type="submit" variant="outline" disabled={!texto.trim() || comentar.isPending}>
          {comentar.isPending && <Spinner />}
          Comentar
        </Button>
      </div>
    </form>
  )
}

export function Historico({
  achadoId,
  podeComentar = false,
}: {
  achadoId: string
  podeComentar?: boolean
}) {
  const historico = useHistorico(achadoId)
  // Eventos que chegam depois da primeira carga entram com animação (resposta a uma ação).
  const [iniciais, setIniciais] = useState<Set<string> | null>(null)
  if (historico.data && iniciais === null) setIniciais(new Set(historico.data.map((e) => e.id)))
  if (historico.isPending) return <Carregando />
  if (historico.isError) return <MensagemErro erro={historico.error} />

  const dia = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short' })
  const hora = new Intl.DateTimeFormat('pt-BR', { timeStyle: 'short' })

  return (
    <>
      <ol className="divide-y border-y">
        {historico.data.map((e) => {
          const Icone = ICONES[e.tipo]
          const novo = iniciais !== null && !iniciais.has(e.id)
          const destaque = e.tipo === 'Transicao' || e.tipo === 'Comentario'
          return (
            <li
              key={e.id}
              data-evento={e.tipo}
              className={cn(
                'linha-tempo__item grid grid-cols-[88px_minmax(0,1fr)] gap-4 py-3 sm:grid-cols-[104px_minmax(0,1fr)]',
                novo && 'evento-entra',
              )}
            >
              <time
                className="pt-0.5 text-[13px] leading-snug tabular-nums"
                dateTime={String(e.ocorridoEm)}
              >
                <span className="block font-semibold">{dia.format(new Date(e.ocorridoEm))}</span>
                <span className="block text-muted-foreground">
                  {hora.format(new Date(e.ocorridoEm))}
                </span>
              </time>
              <div className="min-w-0">
                <p className="linha-tempo__cabecalho flex gap-2 text-[15px]">
                  <Icone
                    aria-hidden
                    className={cn(
                      'mt-1 size-4 shrink-0',
                      destaque ? 'text-primary' : 'text-muted-foreground',
                    )}
                  />
                  <span>
                    <span className="font-bold">{e.autor.nome}</span> {descrever(e)}
                  </span>
                </p>
                {e.tipo === 'Comentario' && e.valorNovo && (
                  <p className="linha-tempo__comentario texto-pre mt-2 rounded-md bg-accent px-3.5 py-2.5 text-[15px] text-accent-foreground">
                    {e.valorNovo}
                  </p>
                )}
                {e.justificativa && (
                  <p className="linha-tempo__justificativa texto-pre mt-2 rounded-md bg-muted px-3.5 py-2.5 text-[15px]">
                    <span className="mb-0.5 block text-[13px] text-muted-foreground">
                      Justificativa
                    </span>
                    {e.justificativa}
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ol>
      {podeComentar && <FormularioComentario achadoId={achadoId} />}
    </>
  )
}
