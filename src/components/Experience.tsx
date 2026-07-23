const experiences = [
  {
    period: '2025 — atual',
    role: 'Desenvolvedor PJ',
    company: 'RM Consult',
    desc: 'Consultoria de software, atuando em projetos e integrações para clientes.',
  },
  {
    period: '2024 — 2025',
    role: 'Desenvolvedor Júnior (efetivado)',
    company: 'Ferreira e Borzone',
    desc: 'Efetivado após o estágio, com maior autonomia sobre entregas e integrações.',
  },
  {
    period: '2023 — 2024',
    role: 'Estagiário em Desenvolvimento',
    company: 'Ferreira e Borzone',
    desc: 'Início da trajetória profissional em desenvolvimento de software.',
  },
]

function Experience() {
  return (
    <section id="experiencia" className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-50">
        Experiência profissional
      </h2>
      <ol className="mt-8 space-y-8 border-l border-stone-200 pl-6 dark:border-stone-800">
        {experiences.map((exp) => (
          <li key={exp.role + exp.period} className="relative">
            <span className="absolute -left-[27px] top-1.5 h-2 w-2 rounded-full bg-stone-400 dark:bg-stone-600" />
            <p className="text-sm font-medium text-stone-500 dark:text-stone-400">
              {exp.period}
            </p>
            <h3 className="mt-1 text-lg font-medium text-stone-900 dark:text-stone-100">
              {exp.role} · {exp.company}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              {exp.desc}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Experience
