import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { CircleAlertIcon } from 'lucide-react'
import { ErroApi } from '@/api/cliente'
import { useSessao } from '@/auth/sessao'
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

export function FormularioEntrada({
  destino,
  focar = false,
}: {
  destino: string
  focar?: boolean
}) {
  const { entrar } = useSessao()
  const navegar = useNavigate()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)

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
    <section
      id="entrar"
      aria-labelledby="titulo-entrar"
      className="scroll-mt-8 rounded-xl border bg-card p-6 sm:p-8"
    >
      <h2 id="titulo-entrar" className="text-[26px] leading-tight font-extrabold">
        Entrar
      </h2>
      <p className="mt-1.5 mb-6 text-[15px] text-muted-foreground">
        Use o e-mail e a senha cadastrados pelo administrador.
      </p>
      <form onSubmit={(e) => void aoEnviar(e)} noValidate>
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
              autoFocus={focar}
              className="h-11 bg-background"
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
              className="h-11 bg-background"
            />
          </Field>
          <Button
            type="submit"
            size="lg"
            className="h-12 w-full text-base font-bold"
            disabled={enviando}
          >
            {enviando && <Spinner />}
            {enviando ? 'Entrando…' : 'Entrar'}
          </Button>
        </FieldGroup>
      </form>
    </section>
  )
}
