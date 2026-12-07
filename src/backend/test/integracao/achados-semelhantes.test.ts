import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { criarAmbienteTeste, type AmbienteTeste } from '../apoio/app-teste.js'
import { criarAchadoApi, criarProjetoApi } from '../apoio/fabricas.js'

interface Semelhante {
  id: string
  codigo: string
  titulo: string
  status: string
  motivos: string[]
}

describe('achados semelhantes (issue #50)', () => {
  let t: AmbienteTeste
  let cookie: string
  let projeto: { id: string }
  let outroProjeto: { id: string }

  async function semelhantes(projetoId: string, consulta: Record<string, string>) {
    const qs = new URLSearchParams(consulta).toString()
    return t.requisitar(`/api/projetos/${projetoId}/achados/semelhantes?${qs}`, { cookie })
  }

  async function itens(projetoId: string, consulta: Record<string, string>) {
    const res = await semelhantes(projetoId, consulta)
    expect(res.status).toBe(200)
    return ((await res.json()) as { itens: Semelhante[] }).itens
  }

  beforeAll(async () => {
    t = await criarAmbienteTeste()
    const s = await t.sessaoDe('Analista')
    cookie = s.cookie
    projeto = await criarProjetoApi(t, cookie, s.usuario.id)
    outroProjeto = await criarProjetoApi(t, cookie, s.usuario.id)
  })
  afterAll(async () => {
    await t.banco.encerrar()
  })

  it('aponta achado aberto com a mesma localização e o mesmo CWE', async () => {
    const existente = await criarAchadoApi(t, cookie, projeto.id, {
      titulo: 'Serviço FTP anônimo habilitado',
      localizacao: '10.0.0.40:21/tcp',
      cweId: 287,
    })
    const r = await itens(projeto.id, {
      titulo: 'Login sem senha no servidor de arquivos',
      localizacao: '  10.0.0.40:21/TCP ',
      cweId: '287',
    })
    const achado = r.find((i) => i.id === existente.id)
    expect(achado?.motivos).toEqual(['localizacao-cwe'])
  })

  it('não aponta a mesma localização quando o CWE é diferente', async () => {
    const existente = await criarAchadoApi(t, cookie, projeto.id, {
      titulo: 'Banner do servidor SMTP revela a versão',
      localizacao: '10.0.0.41:25/tcp',
      cweId: 200,
    })
    const r = await itens(projeto.id, {
      titulo: 'Relay aberto permite envio anônimo',
      localizacao: '10.0.0.41:25/tcp',
      cweId: '269',
    })
    expect(r.map((i) => i.id)).not.toContain(existente.id)
  })

  it('aponta achado aberto com título parecido', async () => {
    const existente = await criarAchadoApi(t, cookie, projeto.id, {
      titulo: 'SQL Injection no formulário de login',
      localizacao: 'POST /rest/user/login',
      cweId: 89,
    })
    const r = await itens(projeto.id, { titulo: 'SQL injection no formulario do login' })
    expect(r.find((i) => i.id === existente.id)?.motivos).toEqual(['titulo'])
  })

  it('não aponta achados encerrados', async () => {
    const encerrado = await criarAchadoApi(t, cookie, projeto.id, {
      titulo: 'Diretório de backup listável no servidor web',
      localizacao: '/backup/',
      cweId: 548,
    })
    const res = await t.requisitar(`/api/achados/${encerrado.id}/transicoes`, {
      metodo: 'POST',
      cookie,
      corpo: {
        destino: 'FalsoPositivo',
        justificativa: 'O diretório só existe no ambiente de laboratório.',
        versao: encerrado.versao,
      },
    })
    expect(res.status).toBe(200)
    const r = await itens(projeto.id, {
      titulo: 'Diretório de backup listável no servidor web',
      localizacao: '/backup/',
      cweId: '548',
    })
    expect(r.map((i) => i.id)).not.toContain(encerrado.id)
  })

  it('não aponta achados de outro projeto', async () => {
    const deOutro = await criarAchadoApi(t, cookie, outroProjeto.id, {
      titulo: 'Cabeçalho HSTS ausente na aplicação',
      localizacao: 'https://app.lab/',
      cweId: 319,
    })
    const r = await itens(projeto.id, {
      titulo: 'Cabeçalho HSTS ausente na aplicação',
      localizacao: 'https://app.lab/',
      cweId: '319',
    })
    expect(r.map((i) => i.id)).not.toContain(deOutro.id)
  })

  it('na edição, não aponta o próprio achado', async () => {
    const proprio = await criarAchadoApi(t, cookie, projeto.id, {
      titulo: 'Token JWT sem expiração definida',
      localizacao: 'src/auth/token.ts:42',
      cweId: 613,
    })
    const r = await itens(projeto.id, {
      titulo: 'Token JWT sem expiração definida',
      localizacao: 'src/auth/token.ts:42',
      cweId: '613',
      excluirId: proprio.id,
    })
    expect(r.map((i) => i.id)).not.toContain(proprio.id)
  })

  it('sem título suficiente nem localização, não compara nada', async () => {
    expect(await itens(projeto.id, { titulo: 'SQL' })).toEqual([])
    expect(await itens(projeto.id, {})).toEqual([])
  })

  it('devolve no máximo cinco candidatos', async () => {
    for (let i = 0; i < 7; i++)
      await criarAchadoApi(t, cookie, projeto.id, {
        titulo: `Porta de gerência exposta ${i}`,
        localizacao: '10.0.0.99:8443/tcp',
        cweId: 668,
      })
    const r = await itens(projeto.id, { localizacao: '10.0.0.99:8443/tcp', cweId: '668' })
    expect(r).toHaveLength(5)
  })

  it('desenvolvedor também consulta, como na listagem', async () => {
    const dev = await t.sessaoDe('Desenvolvedor')
    const res = await t.requisitar(
      `/api/projetos/${projeto.id}/achados/semelhantes?titulo=SQL%20Injection%20no%20login`,
      { cookie: dev.cookie },
    )
    expect(res.status).toBe(200)
  })

  it('recusa parâmetros inválidos e projeto inexistente', async () => {
    expect((await semelhantes(projeto.id, { cweId: 'abc' })).status).toBe(400)
    expect((await semelhantes(projeto.id, { excluirId: 'nao-e-uuid' })).status).toBe(400)
    expect((await semelhantes(projeto.id, { titulo: 'x'.repeat(161) })).status).toBe(400)
    expect((await semelhantes(projeto.id, { outro: '1' })).status).toBe(400)
    expect(
      (await semelhantes('00000000-0000-4000-8000-000000000000', { titulo: 'Qualquer título' }))
        .status,
    ).toBe(404)
  })

  it('exige sessão', async () => {
    const res = await t.requisitar(`/api/projetos/${projeto.id}/achados/semelhantes`)
    expect(res.status).toBe(401)
  })
})
