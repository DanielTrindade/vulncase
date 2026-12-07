import { Pulseira } from '@/componentes/selos'

const CADEIA = [
  { quando: '03/11 09:12', quem: 'Bruno Analista', oque: 'registrou o achado WEB-0001' },
  { quando: '03/11 09:40', quem: 'Bruno Analista', oque: 'atribuiu a Carla Desenvolvedora' },
  {
    quando: '03/11 09:41',
    quem: 'Bruno Analista',
    oque: 'alterou o status de Aberto para Em correção',
  },
  {
    quando: '05/11 16:05',
    quem: 'Carla Desenvolvedora',
    oque: 'alterou para Aguardando verificação: “Consulta reescrita com parâmetros.”',
  },
]

export function Etiqueta() {
  return (
    <figure className="etiqueta-cena relative mx-auto w-full max-w-[640px] pt-10 lg:mx-0">
      <span
        aria-hidden
        className="absolute top-0 left-[34px] z-10 h-[77px] w-[2px] rounded-full bg-[#8a8e8a]"
      />
      <div className="etiqueta relative rounded-[10px] bg-[#f1efe6] py-6 pr-6 pl-[68px] text-[#1c1f22] shadow-[0_22px_48px_-12px_rgba(0,0,0,0.6)] sm:py-7 sm:pr-8 sm:pl-[78px]">
        <span
          aria-hidden
          className="absolute top-[26px] left-[24px] size-[22px] rounded-full bg-[#131615] shadow-[inset_0_0_0_3px_#c9c5b6]"
        />
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono text-[26px] leading-none font-semibold tracking-tight sm:text-[30px]">
              WEB-0001
            </p>
            <p className="mt-2.5 text-[17px] leading-snug font-extrabold sm:text-[21px]">
              SQL Injection no formulário de login
            </p>
          </div>
          <Pulseira severidade="Critica" tamanho="grande" className="mt-0.5 shrink-0" />
        </div>

        <dl className="mt-5 hidden grid-cols-[104px_minmax(0,1fr)] gap-x-4 gap-y-1.5 border-t border-dashed border-[#b9b4a3] pt-4 text-[14px] sm:grid sm:grid-cols-[120px_minmax(0,1fr)]">
          <dt className="text-[#62655f]">Localização</dt>
          <dd className="font-mono text-[13px] [overflow-wrap:anywhere]">POST /rest/user/login</dd>
          <dt className="text-[#62655f]">Classificação</dt>
          <dd>
            A03:2021 Injection · <span className="font-mono text-[13px]">CWE-89</span> · CVSS 9.8
          </dd>
          <dt className="text-[#62655f]">Prazo</dt>
          <dd>7 dias, pela severidade crítica</dd>
        </dl>

        <ol className="mt-4 hidden gap-1.5 border-t border-dashed border-[#b9b4a3] pt-4 text-[13.5px] leading-snug sm:grid sm:pr-[150px]">
          {CADEIA.map((e) => (
            <li key={e.quando + e.oque} className="grid grid-cols-[86px_minmax(0,1fr)] gap-3">
              <span className="font-mono text-[12.5px] text-[#62655f]">{e.quando}</span>
              <span>
                <span className="font-semibold">{e.quem}</span> {e.oque}
              </span>
            </li>
          ))}
        </ol>

        <span className="carimbo mt-4 inline-block rounded-md border-[3px] border-[#2f5d57] px-3 py-1.5 text-center text-[12px] leading-tight font-extrabold tracking-[0.06em] text-[#2f5d57] uppercase sm:absolute sm:right-7 sm:bottom-9 sm:mt-0 sm:w-[132px]">
          Aguardando verificação
        </span>
      </div>
      <figcaption className="mt-3 pl-1 text-[13px] text-muted-foreground sm:mt-4">
        Achado fictício da carga de demonstração
        <span className="hidden sm:inline">, com a evolução que o VulnCase registra</span>. Datas
        ilustrativas.
      </figcaption>
    </figure>
  )
}
