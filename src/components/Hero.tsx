import { CV_URL } from '../lib/site'

function Hero() {
  return (
    <section id="topo" className="mx-auto max-w-3xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-24">
      <p className="text-sm font-medium text-stone-500 dark:text-stone-400">
        Bernardo Madeira — Desenvolvedor Full Stack Pleno/Sênior
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl dark:text-stone-50">
        Especialista em Soluções Web e Integração de Sistemas.
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600 dark:text-stone-400">
        Atuo no ciclo completo — da análise à entrega — em sistemas legados, desenvolvendo integrações robustas e soluções web para ambientes corporativos.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href="#projetos"
          className="rounded-md bg-stone-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-700 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-300"
        >
          Ver cases
        </a>
        <a
          href={CV_URL}
          download
          className="rounded-md px-5 py-2.5 text-sm font-medium text-stone-900 ring-1 ring-stone-300 transition-colors hover:ring-stone-400 dark:text-stone-100 dark:ring-stone-700 dark:hover:ring-stone-500"
        >
          Baixar CV
        </a>
      </div>
    </section>
  )
}

export default Hero
