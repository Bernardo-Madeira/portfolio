import { getAge } from '../lib/age'

function About() {
  return (
    <section id="sobre" className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-50">
        Sobre
      </h2>
      <div className="mt-6 space-y-4 text-base leading-relaxed text-stone-600 dark:text-stone-400">
        <p>
          {getAge()} anos, formado em Análise e Desenvolvimento de Sistemas pela{' '}
          <a href="https://www.faeterj-rio.edu.br/" className="underline">
            FAETERJ
          </a>
          , com conclusão em 2026.1.
        </p>
        <p>
          Comecei como estagiário de desenvolvimento, fui efetivado e hoje
          atuo como PJ para uma empresa de consultoria de software, o que me deu contato
          direto com diferentes contextos, sistemas legados e prazos reais de
          entrega.
        </p>
        <p>
          Meu foco não é só escrever código: entendo o ciclo completo de
          construção de software, da análise do problema à integração e ao
          deploy.
        </p>
      </div>
    </section>
  )
}

export default About
