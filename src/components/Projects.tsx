interface ProjectCase {
  title: string
  stack: string
  timeline?: string
  context: string[]
  problem: {
    user: string[]
    business: string[]
  }
  solution: {
    description: string
    highlights: string[]
  }
  process: string[]
  results: {
    outcomes: string[]
  }
  role: string
}

const cases: ProjectCase[] = [
  {
    title:
      'Migração para NFS-e: adequação fiscal de sistema legado antes do prazo do governo',
    stack: 'CakePHP (PHP) · API governamental (NFS-e)',
    timeline: 'Prazo legal do governo: adequação total até o final de 2025',
    context: [
      'Integração da emissão de notas fiscais de serviço com o novo modelo NFS-e (Nota Fiscal de Serviço Eletrônica), dentro de um sistema legado construído em CakePHP.',
      'Sistema interno usado pela área de faturamento da empresa para emissão de notas fiscais no dia a dia.',
      'Não era um projeto por escolha própria: era uma exigência regulatória com prazo fixo, aplicada sobre uma base de código já em produção.',
    ],
    problem: {
      user: [
        'O modelo antigo de emissão ficaria obsoleto, travando a rotina de faturamento da equipe assim que a exigência entrasse em vigor.',
      ],
      business: [
        'Risco real de não conformidade fiscal e penalidades caso a adequação não fosse concluída antes do prazo do governo.',
        'Necessidade de manter o sistema legado em CakePHP operando sem interromper o faturamento durante a migração.',
      ],
    },
    solution: {
      description:
        'Implementação completa da integração com a API do governo para NFS-e diretamente no sistema legado, preservando o fluxo de faturamento já em uso pela equipe.',
      highlights: [
        'Consumo da API governamental para emissão e consulta de notas em NFS-e',
        'Adaptação do módulo de faturamento existente, sem reescrita completa do legado',
      ],
    },
    process: [
      'Optei por integrar dentro do próprio CakePHP, em vez de propor uma reescrita, porque o sistema já sustentava o faturamento em produção e o prazo do governo não deixava espaço para o risco de um projeto maior.',
    ],
    results: {
      outcomes: [
        'Sistema adequado à nova exigência legal antes do prazo do governo, eliminando o risco de não conformidade fiscal.',
      ],
    },
    role: 'Responsável único pela implementação — da análise técnica à entrega em produção.',
  },
  {
    title: 'Bolecode Itaú + Pix: modernização do fluxo de cobrança',
    stack: 'CakePHP (PHP) · API Bolecode/Pix Itaú',
    context: [
      'Implementação da solução Bolecode do Itaú, adicionando a opção de pagamento via Pix integrada ao boleto já gerado pelo sistema.',
      'Sistema interno da empresa, usado pelos clientes na hora de pagar cobranças geradas pela empresa.',
      'Modernização de um fluxo já existente (emissão de boleto), não a criação de algo do zero.',
    ],
    problem: {
      user: [
        'Clientes só tinham a opção tradicional de boleto, sem uma forma de pagamento mais rápida como o Pix.',
      ],
      business: [
        'Necessidade de modernizar o fluxo de cobrança para acompanhar as tendências de pagamento do mercado.',
        'Entrega dependia de coordenação com outra frente do projeto (infraestrutura/DevOps), tocada por outro desenvolvedor em paralelo.',
      ],
    },
    solution: {
      description:
        'Implementação da solução Bolecode do Itaú no sistema da empresa, incluindo a opção de pagamento via Pix integrada ao boleto gerado.',
      highlights: [
        'Integração com a API Bolecode/Pix do Itaú',
        'Fluxo de geração de boleto adaptado para exibir a opção de pagamento via Pix',
      ],
    },
    process: [
      'Trabalhei em paralelo com o desenvolvedor responsável pela infraestrutura: enquanto ele cuidava da camada de DevOps, me concentrei na integração da API e no fluxo dentro do CakePHP, para que uma frente não bloqueasse a outra.',
    ],
    results: {
      outcomes: [
        'Modernização do fluxo de cobrança, oferecendo aos clientes uma forma de pagamento mais rápida e alinhada às tendências atuais.',
      ],
    },
    role: 'Implementação no sistema (CakePHP), em parceria com 1 desenvolvedor responsável por infraestrutura/DevOps.',
  },
]

function SectionLabel({ children }: { children: string }) {
  return (
    <h4 className="text-xs font-semibold uppercase tracking-wide text-stone-400 dark:text-stone-500">
      {children}
    </h4>
  )
}

function ProjectCard({ c }: { c: ProjectCase }) {
  return (
    <article className="rounded-xl border border-stone-200 p-6 dark:border-stone-800 sm:p-8">
      <h3 className="text-lg font-medium text-stone-900 dark:text-stone-100">
        {c.title}
      </h3>
      <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
        {c.stack}
        {c.timeline ? ` · ${c.timeline}` : ''}
      </p>

      <div className="mt-6 space-y-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
        {c.context.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <div className="mt-8">
        <SectionLabel>O problema</SectionLabel>
        <div className="mt-3 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
              Dor do usuário
            </p>
            <ul className="mt-2 list-disc space-y-2 pl-4 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              {c.problem.user.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
              Objetivo do negócio
            </p>
            <ul className="mt-2 list-disc space-y-2 pl-4 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              {c.problem.business.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <SectionLabel>A solução</SectionLabel>
        <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
          {c.solution.description}
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-4 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
          {c.solution.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="mt-8">
        <SectionLabel>Processo e raciocínio</SectionLabel>
        <div className="mt-3 space-y-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
          {c.process.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <SectionLabel>Resultados e aprendizados</SectionLabel>
        <ul className="mt-3 list-disc space-y-2 pl-4 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
          {c.results.outcomes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="mt-8 rounded-lg bg-stone-50 px-4 py-3 dark:bg-stone-900">
        <p className="text-xs font-semibold uppercase tracking-wide text-stone-400 dark:text-stone-500">
          Meu papel
        </p>
        <p className="mt-1 text-sm text-stone-700 dark:text-stone-300">
          {c.role}
        </p>
      </div>
    </article>
  )
}

function Projects() {
  return (
    <section id="projetos" className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-50">
        Cases
      </h2>
      <p className="mt-3 text-sm text-stone-500 dark:text-stone-400">
        Soluções internas entregues em sistemas de produção — sem demo
        pública disponível.
      </p>
      <div className="mt-10 space-y-10">
        {cases.map((c) => (
          <ProjectCard key={c.title} c={c} />
        ))}
      </div>
    </section>
  )
}

export default Projects
