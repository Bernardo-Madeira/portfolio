import { CV_URL, EMAIL } from '../lib/site'

function Contact() {
  return (
    <section id="contato" className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-50">
        Contato
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-600 dark:text-stone-400">
        Aberto a novas oportunidades e conversas sobre projetos.
      </p>
      <div className="mt-6 flex flex-wrap gap-4">
        <a
          href={CV_URL}
          download
          className="rounded-md bg-stone-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-700 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-300"
        >
          Download CV
        </a>
        <a
          href={`mailto:${EMAIL}`}
          className="rounded-md px-5 py-2.5 text-sm font-medium text-stone-900 ring-1 ring-stone-300 transition-colors hover:ring-stone-400 dark:text-stone-100 dark:ring-stone-700 dark:hover:ring-stone-500"
        >
          E-mail
        </a>
      </div>
    </section>
  )
}

export default Contact
