import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router'
import { CircleAlertIcon } from 'lucide-react'
import { ErroApi } from '@/api/cliente'
import { useSessao } from '@/auth/sessao'
import { SEVERIDADES } from '@vulncase/compartilhado'
import { Marca } from '@/componentes/marca'
import { Pulseira } from '@/componentes/selos'
import { Alert, AlertDescription } from '@/componentes/ui/alert'
import { Button } from '@/componentes/ui/button'
import { Field, FieldGroup, FieldLabel } from '@/componentes/ui/field'
import { Input } from '@/componentes/ui/input'
import { Spinner } from '@/componentes/ui/spinner'

function mensagemEntrada(err: unknown): string {
  if (err instanceof ErroApi) {
    if (err.status === 429) {
      return 'Conta bloqueada por excesso de tentativas. Aguarde 15 minutos e tente de novo.'
    }
    if (err.status === 401 || err.status === 400) return 'E-mail ou senha incorretos.'
  }
  return 'Não foi possível entrar. Verifique a conexão e tente de novo.'
}

export function PaginaEntrar() {
  const { usuario, entrar } = useSessao()
  const navegar = useNavigate()
  const local = useLocation()
  const destino = (local.state as { destino?: string } | null)?.destino ?? '/'
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)

  if (usuario) return <Navigate to={destino} replace />

  async function aoEnviar(e: FormEvent) {
    e.preventDefault()
    setErro(null)
    if (!email.trim() || !senha) return setErro('Informe o e-mail e a senha.')
    setEnviando(true)
    try {
      await entrar(email, senha)
      navegar(destino, { replace: true })
    } catch (err) {
      setErro(mensagemEntrada(err))
      setSenha('')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <section className="flex flex-col bg-cabecalho px-6 py-6 text-cabecalho-foreground md:px-12 md:py-10">
        <Marca />
        <div className="mt-8 max-w-[440px] lg:mt-auto">
          <p className="text-[26px] leading-tight font-bold tracking-[-0.015em] md:text-[32px]">
            Cada achado na fila certa: o mais grave e o mais atrasado primeiro.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-cabecalho-suave">
            Registre, atribua e acompanhe a correção dos achados de segurança da equipe, com o
            histórico de cada decisão.
          </p>
          <ul aria-label="Escala de severidade" className="mt-6 flex flex-wrap gap-2 lg:mt-8">
            {SEVERIDADES.map((s) => (
              <li key={s}>
                <Pulseira severidade={s} />
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-6 text-[13px] text-cabecalho-suave lg:mt-auto">
          Projeto Integrador ICC330, UFAM
        </p>
      </section>

      <main className="flex items-center px-6 py-12 md:px-16">
        <form className="w-full max-w-[380px]" onSubmit={(e) => void aoEnviar(e)} noValidate>
          <h1 className="text-[28px] leading-tight font-bold tracking-[-0.015em]">Entrar</h1>
          <p className="mt-1.5 mb-7 text-[15px] text-muted-foreground">
            Use o e-mail e a senha cadastrados pelo administrador.
          </p>
          <FieldGroup className="gap-5">
            {erro && (
              <Alert variant="destructive">
                <CircleAlertIcon />
                <AlertDescription>{erro}</AlertDescription>
              </Alert>
            )}
            <Field>
              <FieldLabel htmlFor="email">E-mail</FieldLabel>
              <Input
                id="email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoFocus
                className="h-10 bg-card"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="senha">Senha</FieldLabel>
              <Input
                id="senha"
                type="password"
                autoComplete="current-password"
                required
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                className="h-10 bg-card"
              />
            </Field>
            <Button type="submit" size="lg" className="w-full" disabled={enviando}>
              {enviando && <Spinner />}
              {enviando ? 'Entrando…' : 'Entrar'}
            </Button>
          </FieldGroup>
        </form>
      </main>
    </div>
  )
}
