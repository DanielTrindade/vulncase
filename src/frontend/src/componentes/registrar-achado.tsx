import { useNavigate } from 'react-router'
import { ChevronDownIcon, PlusIcon } from 'lucide-react'
import { useProjetos } from '@/api/projetos'
import { Button } from '@/componentes/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/componentes/ui/dropdown-menu'

export function RegistrarAchado() {
  const projetos = useProjetos(false)
  const navegar = useNavigate()
  const lista = projetos.data ?? []
  if (lista.length === 1) {
    return (
      <Button onClick={() => navegar(`/projetos/${lista[0]!.id}/achados/novo`)}>
        <PlusIcon />
        Registrar achado
      </Button>
    )
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button disabled={lista.length === 0}>
          <PlusIcon />
          Registrar achado
          <ChevronDownIcon className="-mr-1 opacity-80" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-64">
        <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
          Em qual projeto?
        </DropdownMenuLabel>
        {lista.map((p) => (
          <DropdownMenuItem key={p.id} onSelect={() => navegar(`/projetos/${p.id}/achados/novo`)}>
            <span className="w-12 font-mono text-xs text-muted-foreground">{p.prefixo}</span>
            {p.nome}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
