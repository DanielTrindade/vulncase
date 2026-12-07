import { Link, Outlet, useLocation, useNavigate } from 'react-router'
import { ChevronDownIcon, LogOutIcon, UserRoundIcon } from 'lucide-react'
import { ROTULOS_PAPEL, STATUS_NAO_ENCERRADOS, type Papel } from '@vulncase/compartilhado'
import { useSessao, useUsuario } from '@/auth/sessao'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/componentes/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import { Marca } from './marca'

interface ItemMenu {
  para: string
  rotulo: string
  ativo: (caminho: string, busca: URLSearchParams, eu: string) => boolean
  papeis?: Papel[]
}

function urlMeus(eu: string) {
  const p = new URLSearchParams({ responsavelId: eu, ordenarPor: 'severidade' })
  for (const s of STATUS_NAO_ENCERRADOS) p.append('status', s)
  return `/achados?${p.toString()}`
}

const MENU: ItemMenu[] = [
  { para: '/painel', rotulo: 'Painel', ativo: (c) => c === '/painel' },
  {
    para: 'meus',
    rotulo: 'Meus achados',
    ativo: (c, b, eu) => c === '/achados' && b.get('responsavelId') === eu,
  },
  {
    para: '/achados',
    rotulo: 'Achados',
    ativo: (c, b, eu) => c.startsWith('/achados') && b.get('responsavelId') !== eu,
  },
  { para: '/projetos', rotulo: 'Projetos', ativo: (c) => c.startsWith('/projetos') },
  {
    para: '/usuarios',
    rotulo: 'Usuários',
    ativo: (c) => c.startsWith('/usuarios'),
    papeis: ['Administrador'],
  },
]

function iniciais(nome: string) {
  const partes = nome.trim().split(/\s+/)
  return (
    (partes[0]?.[0] ?? '') + (partes.length > 1 ? (partes.at(-1)?.[0] ?? '') : '')
  ).toUpperCase()
}

/** Menu da conta: troca de senha e saída. */
function MenuConta() {
  const usuario = useUsuario()
  const { sair } = useSessao()
  const navegar = useNavigate()

  async function aoSair() {
    await sair().catch(() => undefined)
    navegar('/entrar', { replace: true })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Menu da conta"
        className="pressionavel flex items-center gap-2.5 rounded-md py-1.5 pr-2 pl-1.5 text-left text-cabecalho-foreground outline-none hover:bg-white/10 focus-visible:ring-[3px] focus-visible:ring-white/40 data-[state=open]:bg-white/10"
      >
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-cabecalho-foreground text-xs font-bold text-cabecalho">
          {iniciais(usuario.nome)}
        </span>
        <span className="hidden min-w-0 leading-tight sm:block">
          <span className="block max-w-44 truncate text-sm font-semibold" data-testid="conta-nome">
            {usuario.nome}
          </span>
          <span className="block truncate text-xs text-cabecalho-suave">
            {ROTULOS_PAPEL[usuario.papel]}
          </span>
        </span>
        <ChevronDownIcon className="size-4 shrink-0 text-cabecalho-suave" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-60">
        <DropdownMenuLabel className="font-normal">
          <span className="block text-sm font-medium">{usuario.nome}</span>
          <span className="block truncate text-xs text-muted-foreground">{usuario.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => navegar('/conta')}>
          <UserRoundIcon />
          Minha conta
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => void aoSair()}>
          <LogOutIcon />
          Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function Layout() {
  const { temPapel } = useSessao()
  const eu = useUsuario()
  const local = useLocation()
  const busca = new URLSearchParams(local.search)
  const itens = MENU.filter((i) => !i.papeis || temPapel(...i.papeis))

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 bg-cabecalho text-cabecalho-foreground">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-x-6 px-4 md:h-14 md:flex-nowrap md:px-8">
          <Link
            to="/painel"
            className="flex h-14 shrink-0 items-center rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-white/40"
          >
            <Marca />
          </Link>
          <nav
            aria-label="Navegação principal"
            className="order-last -mx-4 flex h-11 w-[calc(100%+2rem)] items-stretch gap-1 overflow-x-auto border-t border-white/10 px-2 md:order-none md:mx-0 md:h-full md:w-auto md:border-0 md:px-0"
          >
            <ItensMenu itens={itens} caminho={local.pathname} busca={busca} eu={eu.id} />
          </nav>
          <div className="ml-auto">
            <MenuConta />
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1320px] px-4 py-6 md:px-8 md:py-8">
        <Outlet />
      </main>
    </div>
  )
}

function ItensMenu({
  itens,
  caminho,
  busca,
  eu,
}: {
  itens: ItemMenu[]
  caminho: string
  busca: URLSearchParams
  eu: string
}) {
  return itens.map((i) => {
    const ativo = i.ativo(caminho, busca, eu)
    return (
      <Link
        key={i.para}
        to={i.para === 'meus' ? urlMeus(eu) : i.para}
        aria-current={ativo ? 'page' : undefined}
        className={cn(
          'flex shrink-0 items-center border-b-[3px] px-3 text-[15px] font-semibold outline-none transition-colors duration-150 focus-visible:bg-white/10',
          ativo
            ? 'border-cabecalho-foreground text-cabecalho-foreground'
            : 'border-transparent text-cabecalho-suave hover:text-cabecalho-foreground',
        )}
      >
        {i.rotulo}
      </Link>
    )
  })
}
