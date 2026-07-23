function Footer() {
  return (
    <footer className="border-t border-stone-200 dark:border-stone-800">
      <div className="mx-auto max-w-3xl px-6 py-8 text-sm text-stone-500 dark:text-stone-400 text-center">
        © {new Date().getFullYear()} Bernardo Madeira
      </div>
    </footer>
  )
}

export default Footer
