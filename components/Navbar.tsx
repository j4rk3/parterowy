'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import PhoneIcon from '@/components/PhoneIcon'
import { withGarage, withoutGarage, type Project } from '@/lib/projects'
import { cities } from '@/lib/cities'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const transparent = pathname === '/'
  const isLight = transparent && !scrolled

  useEffect(() => {
    if (!transparent) return
    const handleScroll = () => setScrolled(window.scrollY > 80)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [transparent])

  const linkClass = `text-lg transition-colors ${
    isLight ? 'text-white hover:text-white/70' : 'text-gray-600 hover:text-gray-900'
  }`

  return (
    <>
      {/* Telefon: zawsze lekko przezroczysty biały pasek, żeby czarne logo i przycisk menu były czytelne na każdym tle.
          Komputer: na stronie głównej przezroczysty, po przewinięciu i na podstronach lekko przezroczysty biały. */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 border-b max-md:border-gray-900/5 max-md:bg-white/65 max-md:shadow-sm max-md:backdrop-blur-lg md:transition md:duration-300 ${
          isLight
            ? 'md:bg-transparent md:border-transparent md:shadow-none md:backdrop-blur-none'
            : 'md:bg-white/80 md:border-gray-900/5 md:shadow-sm md:backdrop-blur-lg'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-24">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo.png"
              alt="S-BUD Parterowy"
              width={160}
              height={82}
              className="object-contain w-[140px] md:w-[160px] h-auto"
              priority
            />
          </Link>

          <div className="hidden md:flex items-center gap-9">
            <NavDropdown
              label="Z garażem"
              href="/parterowy-z-garazem"
              items={projectItems(withGarage, '/parterowy-z-garazem')}
              allLabel="Zobacz wszystkie domy z garażem"
              linkClass={linkClass}
            />
            <NavDropdown
              label="Bez garażu"
              href="/parterowy-bez-garazu"
              items={projectItems(withoutGarage, '/parterowy-bez-garazu')}
              allLabel="Zobacz wszystkie domy bez garażu"
              linkClass={linkClass}
            />
            <NavDropdown
              label="Obszar działalności"
              href="/obszar-dzialalnosci"
              items={cityItems}
              allLabel="Zobacz cały obszar działalności"
              linkClass={linkClass}
            />
            <a
              href="#kontakt"
              className={linkClass}
              onClick={(e) => {
                e.preventDefault()
                document
                  .getElementById('kontakt')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Kontakt
            </a>
            <a
              href="tel:577282100"
              className={`inline-flex items-center gap-2 text-lg px-5 py-2.5 rounded-lg transition-colors ${
                isLight
                  ? 'bg-white/15 border border-white/35 text-white hover:bg-white/25'
                  : 'bg-gray-900 text-white border border-transparent hover:bg-gray-700'
              }`}
            >
              <PhoneIcon /> 577-282-100
            </a>
          </div>

          {/* Hamburger — zawsze widoczny ponad menu */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 z-[60] relative"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Zamknij menu' : 'Menu'}
            aria-expanded={isOpen}
          >
            <span
              className={`block h-0.5 w-7 bg-gray-900 transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}
            />
            <span
              className={`block h-0.5 w-7 bg-gray-900 transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`block h-0.5 w-7 bg-gray-900 transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
      >
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setIsOpen(false)}
        />
        <div
          className={`absolute top-0 left-0 right-0 bg-white/85 backdrop-blur-xl pt-28 pb-8 px-6 flex flex-col gap-1 transition-transform duration-300 ease-in-out ${isOpen ? 'translate-y-0' : '-translate-y-full'}`}
        >
          <Link
            href="/parterowy-z-garazem"
            className="text-lg font-medium text-gray-900 py-3 border-b border-gray-900/10 hover:text-gray-500 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Z garażem
          </Link>
          <Link
            href="/parterowy-bez-garazu"
            className="text-lg font-medium text-gray-900 py-3 border-b border-gray-900/10 hover:text-gray-500 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Bez garażu
          </Link>
          <Link
            href="/obszar-dzialalnosci"
            className="text-lg font-medium text-gray-900 py-3 border-b border-gray-900/10 hover:text-gray-500 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Obszar działalności
          </Link>
          <a
            href="#kontakt"
            className="text-lg font-medium text-gray-900 py-3 border-b border-gray-900/10 hover:text-gray-500 transition-colors block"
            onClick={() => {
              setIsOpen(false)
              setTimeout(() => {
                document
                  .getElementById('kontakt')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }, 300)
            }}
          >
            Kontakt
          </a>

          <a
            href="tel:577282100"
            className="mt-4 bg-gray-900 text-white text-base px-4 py-3 rounded-xl font-medium inline-flex items-center justify-center gap-2"
            onClick={() => setIsOpen(false)}
          >
            <PhoneIcon /> 577-282-100
          </a>
        </div>
      </div>
    </>
  )
}

type DropdownItem = { href: string; image: string; title: string; subtitle: string }

const projectItems = (list: Project[], base: string): DropdownItem[] =>
  list.map((p) => ({
    href: `${base}/${p.slug}`,
    image: p.images[0],
    title: p.name,
    subtitle: `${p.general.usableArea} · ${p.general.rooms} pokoje`,
  }))

const cityItems: DropdownItem[] = cities.map((c) => ({
  href: `/${c.slug}`,
  image: c.image,
  title: c.name,
  subtitle: `Domy parterowe w ${c.loc}`,
}))

// Rozwijane menu po najechaniu: pozycje z miniaturą
function NavDropdown({
  label,
  href,
  items,
  allLabel,
  linkClass,
}: {
  label: string
  href: string
  items: DropdownItem[]
  allLabel: string
  linkClass: string
}) {
  // Po kliknięciu panel się chowa i nie wraca, dopóki myszka nie opuści menu
  const [closed, setClosed] = useState(false)
  const close = () => {
    setClosed(true)
    ;(document.activeElement as HTMLElement | null)?.blur()
  }
  const openClass = closed
    ? ''
    : 'group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0'

  return (
    <div className="relative group" onMouseLeave={() => setClosed(false)}>
      <Link
        href={href}
        onClick={close}
        className={`${linkClass} inline-flex items-center gap-1 py-8`}
        aria-haspopup="true"
      >
        {label}
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="currentColor"
          className={`w-4 h-4 opacity-60 transition-transform duration-200 ${closed ? '' : 'group-hover:rotate-180 group-focus-within:rotate-180'}`}
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </Link>

      <div
        className={`absolute left-1/2 top-full -translate-x-1/2 -mt-3 pt-3 w-[820px] opacity-0 invisible translate-y-2 transition-all duration-200 ${openClass}`}
      >
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xl p-4">
          <div className="grid grid-cols-2 gap-2">
            {items.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                onClick={close}
                className="group/item flex items-center gap-4 rounded-xl p-2.5 hover:bg-gray-50 transition-colors"
              >
                <div className="relative w-40 h-28 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="160px"
                    className="object-cover transition-transform duration-500 group-hover/item:scale-110"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-lg font-medium text-gray-900">
                    {p.title}
                  </div>
                  <div className="text-base text-gray-500">{p.subtitle}</div>
                </div>
              </Link>
            ))}
          </div>
          <Link
            href={href}
            onClick={close}
            className="mt-3 flex items-center justify-between rounded-xl bg-gray-50 px-5 py-4 text-lg text-gray-900 hover:bg-gray-100 transition-colors"
          >
            {allLabel}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
