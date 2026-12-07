import { Link, Navigate, useLocation } from 'react-router'
import { useSessao } from '@/auth/sessao'
import { Marca } from '@/componentes/marca'
import { Etiqueta } from './Etiqueta'
import { FormularioEntrada } from './FormularioEntrada'

const CICLO = [
  {
    etapa: 'Registrar',
    papel: 'Analista',
    texto:
      'Lança o achado com severidade, localização, OWASP, CWE e evidências. O código e o prazo saem na hora.',
  },
  {
    etapa: 'Corrigir',
    papel: 'Desenvolvedor responsável',
    texto:
      'Recebe o achado atribuído, vê só as ações do seu papel e conclui a correção, com uma nota para quem vai verificar.',
  },
  {
    etapa: 'Verificar',
    papel: 'Analista',
    texto: 'Confere a correção e aprova, ou devolve para o responsável explicando o motivo.',
  },
  {
    etapa: 'Encerrar',
    papel: 'Analista ou administrador',
    texto:
      'Corrigido, falso positivo ou risco aceito, este só pelo administrador e com justificativa. Nada some: cada passo fica no histórico.',
  },
]

const TELAS = [
  {
    src: '/landing/painel.webp',
    altura: 900,
    titulo: 'A fila de triagem',
    texto:
      'O painel abre com os achados abertos do mais grave ao menos grave e, dentro da mesma severidade, do prazo mais próximo. Vencidos e sem responsável viram atalhos.',
  },
  {
    src: '/landing/detalhe.webp',
    altura: 616,
    titulo: 'Cada achado como um prontuário',
    texto:
      'A etapa atual e a próxima ação ficam lado a lado. Abaixo, a descrição, as evidências e a evolução datada de tudo o que aconteceu.',
  },
]

function Cabecalho({ soEntrada }: { soEntrada: boolean }) {
  return (
    <header className="mx-auto flex h-16 w-full sm:h-20 max-w-[1280px] items-center justify-between px-5 sm:px-8">
      <Marca />
      <nav aria-label="Seções" className="flex items-center gap-1 text-[15px] sm:gap-2">
        {soEntrada ? (
          <Link
            to="/"
            className="rounded-md px-3 py-2 text-muted-foreground transition-colors duration-150 hover:text-foreground"
          >
            Conhecer o VulnCase
          </Link>
        ) : (
          <>
            <a
              href="#como-funciona"
              className="hidden rounded-md px-3 py-2 text-muted-foreground transition-colors duration-150 hover:text-foreground sm:block"
            >
              Como funciona
            </a>
            <a
              href="#telas"
              className="hidden rounded-md px-3 py-2 text-muted-foreground transition-colors duration-150 hover:text-foreground sm:block"
            >
              Telas
            </a>
            <a
              href="#entrar"
              className="rounded-md border border-input px-4 py-2 font-semibold transition-colors duration-150 hover:border-primary hover:text-primary"
            >
              Entrar
            </a>
          </>
        )}
      </nav>
    </header>
  )
}

function Abertura({ destino, focar }: { destino: string; focar: boolean }) {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-5 pt-2 pb-20 sm:px-8 sm:pt-6 lg:pt-14 lg:pb-28">
      <h1 className="max-w-[20ch] text-[34px] leading-[1.03] font-extrabold tracking-[-0.03em] text-balance sm:text-[56px] lg:text-[68px]">
        Toda vulnerabilidade com quem, quando e por quê.
      </h1>
      <p className="mt-4 max-w-[60ch] text-[17px] sm:mt-5 leading-relaxed text-muted-foreground sm:text-[19px]">
        O VulnCase é o registro dos achados de segurança da equipe
        <span className="hidden sm:inline">
          : cada um com severidade, prazo, evidências e a cadeia completa de quem o registrou,
          corrigiu e verificou
        </span>
        .
      </p>
      <div className="mt-6 grid items-start gap-x-16 gap-y-8 sm:mt-10 sm:gap-y-12 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_400px]">
        <Etiqueta />
        <div className="lg:pt-10">
          <FormularioEntrada destino={destino} focar={focar} />
        </div>
      </div>
    </section>
  )
}

function ComoFunciona() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="titulo-como-funciona"
      className="scroll-mt-4 border-t border-border/70"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 py-20 sm:px-8 lg:py-28">
        <h2
          id="titulo-como-funciona"
          className="max-w-[20ch] text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] sm:text-[44px]"
        >
          Um ciclo com regras, não uma planilha.
        </h2>
        <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-muted-foreground">
          Cada achado segue uma máquina de estados explícita. Quem pode fazer cada passo depende do
          papel, e o servidor confere isso em toda requisição.
        </p>
        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-8">
          <span
            aria-hidden
            className="absolute top-[11px] right-0 left-[11px] hidden border-t-2 border-dashed border-input md:block"
          />
          {CICLO.map((c) => (
            <li
              key={c.etapa}
              className="relative grid grid-cols-[22px_minmax(0,1fr)] gap-x-4 md:block"
            >
              <span
                aria-hidden
                className="relative z-10 block size-[22px] rounded-full border-[3px] border-input bg-background"
              />
              <div className="md:mt-6">
                <h3 className="text-[22px] font-extrabold">{c.etapa}</h3>
                <p className="mt-1 text-[14px] font-semibold text-primary">{c.papel}</p>
                <p className="mt-3 max-w-[34ch] text-[15px] leading-relaxed text-muted-foreground">
                  {c.texto}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Telas() {
  return (
    <section
      id="telas"
      aria-labelledby="titulo-telas"
      className="scroll-mt-4 border-t border-border/70"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 py-20 sm:px-8 lg:py-28">
        <h2
          id="titulo-telas"
          className="max-w-[22ch] text-[32px] leading-[1.08] font-extrabold tracking-[-0.02em] sm:text-[44px]"
        >
          O que a equipe vê depois de entrar.
        </h2>
        <div className="mt-14 grid gap-20">
          {TELAS.map((t, i) => (
            <figure
              key={t.src}
              className={
                'grid items-center gap-8 lg:gap-12 ' +
                (i % 2 === 1
                  ? 'lg:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)]'
                  : 'lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]')
              }
            >
              <figcaption className={i % 2 === 1 ? 'lg:order-2' : undefined}>
                <h3 className="text-[24px] leading-tight font-extrabold">{t.titulo}</h3>
                <p className="mt-3 max-w-[42ch] text-[16px] leading-relaxed text-muted-foreground">
                  {t.texto}
                </p>
              </figcaption>
              <div className="overflow-hidden rounded-xl border bg-card shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]">
                <img
                  src={t.src}
                  alt={`Captura do VulnCase: ${t.titulo.toLowerCase()}, com dados fictícios de demonstração.`}
                  width={1440}
                  height={t.altura}
                  loading="lazy"
                  className="block h-auto w-full"
                />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Rodape() {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-3 px-5 py-10 text-[14px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Marca className="text-base text-foreground" />
        <p>Ambiente de demonstração: todos os achados exibidos são fictícios.</p>
        <a href="#entrar" className="font-semibold text-primary hover:underline">
          Voltar ao formulário de entrada
        </a>
      </div>
    </footer>
  )
}

export function PaginaInicio({ soEntrada = false }: { soEntrada?: boolean }) {
  const { usuario } = useSessao()
  const local = useLocation()
  const destino = (local.state as { destino?: string } | null)?.destino ?? '/painel'
  if (usuario) return <Navigate to={destino} replace />

  return (
    <div className="tema-escuro min-h-dvh overflow-x-clip bg-background text-foreground">
      <Cabecalho soEntrada={soEntrada} />
      <main>
        <Abertura destino={destino} focar={soEntrada} />
        {!soEntrada && (
          <>
            <ComoFunciona />
            <Telas />
          </>
        )}
      </main>
      {!soEntrada && <Rodape />}
    </div>
  )
}
