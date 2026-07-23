import {
  SiReact,
  SiNextdotjs,
  SiFastapi,
  SiLaravel,
  SiCakephp,
} from 'react-icons/si'
import type { IconType } from 'react-icons'

const stack: { name: string; icon: IconType }[] = [
  { name: 'React', icon: SiReact },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'FastAPI', icon: SiFastapi },
  { name: 'Laravel', icon: SiLaravel },
  { name: 'CakePHP', icon: SiCakephp },
]

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-50">
        Skills
      </h2>
      <ul className="mt-6 flex flex-wrap gap-2">
        {stack.map(({ name, icon: Icon }) => (
          <li
            key={name}
            className="flex items-center gap-2 rounded-full border border-stone-200 px-3 py-1.5 text-sm text-stone-700 dark:border-stone-700 dark:text-stone-300"
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            {name}
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-xl text-sm leading-relaxed text-stone-600 dark:text-stone-400">
        Desenvolvimento Full Stack, arquitetura de software, integração de sistemas, APIs REST, modelagem de banco de dados, boas práticas de código e manutenção de sistemas legados.
      </p>
    </section>
  )
}

export default Skills
