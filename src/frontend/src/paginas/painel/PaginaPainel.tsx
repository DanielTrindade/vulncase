import { usePainelGeral } from '@/api/painel'
import { useProjetos } from '@/api/projetos'
import { useSessao, useUsuario } from '@/auth/sessao'
import { CabecalhoPagina } from '@/componentes/cabecalho'
import { Carregando, MensagemErro } from '@/componentes/estado'
import { PainelIndicadores } from '@/componentes/painel'
import { RegistrarAchado } from '@/componentes/registrar-achado'

export function PaginaPainel() {
  const usuario = useUsuario()
  const { temPapel } = useSessao()
  const painel = usePainelGeral()
  const projetos = useProjetos(false)
  const primeiroNome = usuario.nome.split(' ')[0]
  const d = painel.data
  return (
    <>
      <CabecalhoPagina
        titulo="Fila de triagem"
        descricao={
          d
            ? `Olá, ${primeiroNome}. ${d.totalAbertos} ${d.totalAbertos === 1 ? 'achado aberto' : 'achados abertos'} em ${d.projetosAtivos} ${d.projetosAtivos === 1 ? 'projeto ativo' : 'projetos ativos'}, do mais grave ao menos grave.`
            : `Olá, ${primeiroNome}.`
        }
        acoes={temPapel('Analista', 'Administrador') ? <RegistrarAchado /> : undefined}
      />
      {painel.isPending ? (
        <Carregando />
      ) : painel.isError ? (
        <MensagemErro erro={painel.error} />
      ) : (
        <PainelIndicadores dados={painel.data} projetos={projetos.data} />
      )}
    </>
  )
}
