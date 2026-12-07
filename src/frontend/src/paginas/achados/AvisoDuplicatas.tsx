import { CopyIcon, ExternalLinkIcon } from 'lucide-react'
import type { MotivoSemelhanca } from '@vulncase/compartilhado'
import { useSemelhantes } from '@/api/achados'
import { useAtrasado } from '@/componentes/use-atrasado'
import { Pulseira, SeloStatus } from '@/componentes/selos'

const ROTULOS_MOTIVO: Record<MotivoSemelhanca, string> = {
  'localizacao-cwe': 'mesma localização e CWE',
  titulo: 'título parecido',
}

/** Aviso de possíveis duplicatas (issue #50): informa, não bloqueia o registro. */
export function AvisoDuplicatas({
  projetoId,
  titulo,
  localizacao,
  cweId,
  excluirId,
}: {
  projetoId: string
  titulo: string
  localizacao: string
  cweId: number | null
  excluirId?: string
}) {
  const dados = {
    titulo: useAtrasado(titulo, 400),
    localizacao: useAtrasado(localizacao, 400),
    cweId: useAtrasado(cweId, 400),
  }
  const semelhantes = useSemelhantes(projetoId, dados, excluirId)
  const itens = semelhantes.data?.itens ?? []
  if (itens.length === 0) return null

  return (
    <section
      aria-live="polite"
      aria-labelledby="titulo-duplicatas"
      className="rounded-lg border border-input bg-muted/60 p-4"
    >
      <h3 id="titulo-duplicatas" className="flex items-center gap-2 text-[15px] font-bold">
        <CopyIcon aria-hidden className="size-4" />
        Possível duplicata
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">
        {itens.length === 1
          ? 'Já existe um achado aberto parecido neste projeto.'
          : `Já existem ${itens.length} achados abertos parecidos neste projeto.`}{' '}
        Confira antes de registrar; você pode seguir mesmo assim.
      </p>
      <ul className="mt-3 grid gap-2">
        {itens.map((a) => (
          <li
            key={a.id}
            className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-1 rounded-md border bg-card px-3 py-2.5"
          >
            <Pulseira severidade={a.severidade} className="mt-0.5" />
            <div className="min-w-0">
              <a
                href={`/achados/${a.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center gap-1.5 font-semibold hover:underline"
              >
                <span className="font-mono text-[13px] font-normal text-muted-foreground">
                  {a.codigo}
                </span>
                <span className="truncate">{a.titulo}</span>
                <ExternalLinkIcon aria-hidden className="size-3.5 shrink-0" />
                <span className="sr-only">(abre em outra aba)</span>
              </a>
              <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-muted-foreground">
                <SeloStatus status={a.status} className="text-[13px]" />
                <span>{a.motivos.map((m) => ROTULOS_MOTIVO[m]).join(' e ')}</span>
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
