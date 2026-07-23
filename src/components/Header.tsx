import Logo from './Logo'

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#experiencia', label: 'Experiência' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#skills', label: 'Skills' },
  { href: '#contato', label: 'Contato' },
]

function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/80 backdrop-blur-sm dark:border-stone-800 dark:bg-stone-950/80">
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4"
      >
        <a
          href="#topo"
          className="flex items-center gap-2 text-sm font-medium tracking-tight text-stone-900 dark:text-stone-100"
        >
          <Logo className="h-8 w-8 rounded-md" />
          Bernardo Madeira
        </a>
        <ul className="flex gap-5 text-sm text-stone-600 dark:text-stone-400">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="transition-colors hover:text-stone-900 dark:hover:text-stone-100"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
