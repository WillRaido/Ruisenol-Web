import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Logo from './Logo'
import LanguageSwitcher from './LanguageSwitcher'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile menu is open, and close it on Escape.
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
      const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
      window.addEventListener('keydown', onKey)
      return () => {
        document.body.style.overflow = ''
        window.removeEventListener('keydown', onKey)
      }
    }
    document.body.style.overflow = ''
  }, [menuOpen])

  const links = [
    { href: '#courses', label: t('nav.courses') },
    { href: '#team', label: t('nav.team') },
    { href: '#testimonials', label: t('nav.testimonials') },
    { href: '#contact', label: t('nav.contact') },
  ]

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-500 ${
        scrolled || menuOpen
          ? 'glass shadow-[0_1px_0_rgba(16,185,129,0.15)]'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="shrink-0"
          onClick={() => setMenuOpen(false)}
        >
          <Logo />
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-slate-600 transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-emerald-glow-400 after:transition-all after:duration-300 hover:text-emerald-glow-600 hover:after:w-full dark:text-slate-300 dark:hover:text-emerald-glow-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <ThemeToggle />
          <a
            href="#contact"
            className="group relative hidden overflow-hidden rounded-full bg-gradient-to-r from-emerald-glow-500 to-emerald-glow-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_0_20px_rgba(16,185,129,0.35)] transition-transform duration-300 hover:scale-105 sm:inline-flex"
          >
            <span className="relative z-10">{t('nav.cta')}</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/0 via-white/25 to-white/0 transition-transform duration-700 group-hover:translate-x-full" />
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-emerald-glow-500/25 bg-white/70 text-slate-700 md:hidden dark:bg-white/5 dark:text-slate-200"
          >
            <span className="relative block h-3.5 w-4">
              <span
                className={`absolute left-0 top-0 h-0.5 w-4 rounded-full bg-current transition-all duration-300 ${
                  menuOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 rounded-full bg-current transition-opacity duration-200 ${
                  menuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-0.5 w-4 rounded-full bg-current transition-all duration-300 ${
                  menuOpen ? 'bottom-1/2 translate-y-1/2 -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      <div
        className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-out md:hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="glass mx-4 mb-4 flex flex-col gap-1 rounded-2xl p-3 sm:mx-6">
          {links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                animation: menuOpen
                  ? `menu-in 0.35s ease-out ${i * 0.05}s both`
                  : 'none',
              }}
              className="rounded-xl px-3 py-2.5 text-base font-medium text-slate-700 transition-colors hover:bg-emerald-glow-500/10 hover:text-emerald-glow-600 dark:text-slate-200 dark:hover:text-emerald-glow-300"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-1 flex items-center justify-between gap-3 border-t border-emerald-glow-500/15 px-3 pt-3">
            <LanguageSwitcher />
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="rounded-full bg-gradient-to-r from-emerald-glow-500 to-emerald-glow-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_0_20px_rgba(16,185,129,0.35)]"
            >
              {t('nav.cta')}
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
