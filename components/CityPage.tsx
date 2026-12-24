import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import CityAccordion from '@/components/CityAccordion'
import PageHero from '@/components/PageHero'
import PhoneIcon from '@/components/PhoneIcon'

import { type City, type CityPhoto } from '@/lib/cities'

export { cities, getCity, type City } from '@/lib/cities'

export function cityMetadata(city: City): Metadata {
  const heading = city.content.heading
  return {
    title: `${heading} | S-BUD`,
    description: `Budujemy domy parterowe w ${city.loc} i okolicach — od projektu, przez fundamenty, po stan deweloperski i pełne wykończenie. Sprawdź ofertę firmy budowlanej S-BUD.`,
    alternates: { canonical: `/${city.slug}` },
    openGraph: {
      title: heading,
      description: `Budujemy domy parterowe w ${city.loc} i okolicach — od projektu po pełne wykończenie wnętrz.`,
      url: `/${city.slug}`,
      images: [{ url: city.image }],
    },
    twitter: {
      card: 'summary_large_image',
      title: heading,
      description: `Budujemy domy parterowe w ${city.loc} i okolicach — od projektu po pełne wykończenie wnętrz.`,
      images: [city.image],
    },
  }
}

const lead = 'text-gray-600 text-sm leading-relaxed'
const heading = 'text-2xl font-medium text-gray-900'

// Nie pozwala rozdzielić „S-BUD” między dwie linijki
function Text({ children }: { children: string }) {
  return children.split(/(S-BUD)/).map((part, i) =>
    part === 'S-BUD' ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    )
  )
}

// Zdjęcie zawsze w całości, bez przycinania
function Photo({
  photo,
  sizes = '(max-width: 895px) 100vw, 896px',
  className = '',
}: {
  photo: CityPhoto
  sizes?: string
  className?: string
}) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
      loading="lazy"
      className={`w-full h-auto rounded-2xl ${className}`}
    />
  )
}

// Zdjęcia obok siebie na komputerze: szerokość wg proporcji, więc wysokość jest równa
function PhotoRow({ photos }: { photos: CityPhoto[] }) {
  return (
    <div className="flex flex-col md:flex-row gap-4">
      {photos.map((photo) => (
        <div
          key={photo.src}
          className="md:basis-0 md:min-w-0"
          style={{ flexGrow: photo.width / photo.height }}
        >
          <Photo photo={photo} sizes="(max-width: 767px) 100vw, 512px" />
        </div>
      ))}
    </div>
  )
}

const narrow = 'max-w-4xl mx-auto px-4'
const wide = 'max-w-5xl mx-auto px-4'
const twoColumns = 'grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12'

function Paragraphs({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <div className={`text-sm leading-relaxed space-y-4 ${dark ? 'text-white/70' : 'text-gray-600'}`}>
      {items.map((text) => (
        <p key={text}>
          <Text>{text}</Text>
        </p>
      ))}
    </div>
  )
}

// Wodzisław Śląski: nagłówek po lewej, rozwijana lista po prawej, para zdjęć obok siebie
function LayoutLinie({ city }: { city: City }) {
  const { intro, benefits, services, about } = city.content
  const [first, ...rest] = city.photos
  return (
    <div className="py-16 space-y-16">
      <div className={`${narrow} text-center md:text-left`}>
        <Paragraphs items={intro} />
      </div>
      <div className={wide}>
        <Photo photo={first} sizes="(max-width: 1023px) 100vw, 1024px" />
      </div>
      <section className={`${wide} ${twoColumns}`}>
        <div>
          <h2 className={`${heading} mb-4`}><Text>{benefits.title}</Text></h2>
          <Paragraphs items={benefits.paragraphs} />
        </div>
        <CityAccordion
          items={[{ title: benefits.listTitle, content: benefits.list }]}
          variant="linie"
          open
        />
      </section>
      <section className={wide}>
        <h2 className={`${heading} mb-4`}><Text>{services.title}</Text></h2>
        <Paragraphs items={services.paragraphs} />
        <h3 className="mt-8 mb-6 text-sm font-medium text-gray-900">{services.listTitle}</h3>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.list.map((text) => (
            <li key={text} className={`${lead} border-t-2 border-gray-900 pt-4`}>
              {text}
            </li>
          ))}
        </ul>
      </section>
      <div className={wide}>
        <PhotoRow photos={rest} />
      </div>
      <section className={wide}>
        <h2 className={`${heading} mb-4`}><Text>{about.title}</Text></h2>
        <Paragraphs items={about.paragraphs} />
      </section>
    </div>
  )
}

// Żory: zdjęcie obok wstępu, zalety w rozwijanej szarej karcie, usługi na osi z numerami
function LayoutKarty({ city }: { city: City }) {
  const { intro, benefits, services, about } = city.content
  const [first, second] = city.photos
  return (
    <div className="py-16 space-y-16">
      <div className={`${wide} ${twoColumns} items-center`}>
        <Photo photo={first} sizes="(max-width: 767px) 100vw, 512px" className="md:order-2" />
        <div className="text-center md:text-left">
          <Paragraphs items={intro} />
        </div>
      </div>
      <section className={narrow}>
        <h2 className={`${heading} mb-4`}><Text>{benefits.title}</Text></h2>
        <Paragraphs items={benefits.paragraphs} />
        <div className="mt-8">
          <CityAccordion
            items={[{ title: benefits.listTitle, content: benefits.list }]}
            variant="karty"
            open
          />
        </div>
      </section>
      <div className={narrow}>
        <Photo photo={second} />
      </div>
      <section className={narrow}>
        <h2 className={`${heading} mb-4`}><Text>{services.title}</Text></h2>
        <Paragraphs items={services.paragraphs} />
        <h3 className="mt-8 mb-6 text-sm font-medium text-gray-900">{services.listTitle}</h3>
        <ol>
          {services.list.map((text, i) => (
            <li key={text} className="relative flex gap-5 pb-6 last:pb-0 group">
              <span
                aria-hidden="true"
                className="absolute left-5 top-10 bottom-0 w-px bg-gray-200 group-last:hidden"
              />
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-900 text-sm text-white"
              >
                {i + 1}
              </span>
              <p className={`${lead} pt-2`}>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className={narrow}>
        <h2 className={`${heading} mb-4`}><Text>{about.title}</Text></h2>
        <Paragraphs items={about.paragraphs} />
      </section>
    </div>
  )
}

// Jastrzębie-Zdrój: ciemne pasy z rozwijanymi listami, etapy budowy w szarych polach
function LayoutCiemny({ city }: { city: City }) {
  const { intro, benefits, specialty, services, about } = city.content
  const [first, second] = city.photos
  return (
    <div className="pt-16 space-y-16">
      <div className={`${narrow} text-center`}>
        <Paragraphs items={intro} />
      </div>
      <section className="bg-gray-950 py-16">
        <div className={narrow}>
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-medium text-white mb-4"><Text>{benefits.title}</Text></h2>
            <Paragraphs items={benefits.paragraphs} dark />
          </div>
          <CityAccordion
            items={[{ title: benefits.listTitle, content: benefits.list }]}
            variant="ciemny"
            open
          />
        </div>
      </section>
      <div className={wide}>
        <Photo photo={first} sizes="(max-width: 1023px) 100vw, 1024px" />
      </div>
      {specialty && (
        <section className={narrow}>
          <h2 className={`${heading} mb-4`}><Text>{specialty.title}</Text></h2>
          <Paragraphs items={specialty.paragraphs} />
        </section>
      )}
      <section className={wide}>
        <div className="max-w-3xl mx-auto mb-8 text-center">
          <h2 className={`${heading} mb-4`}><Text>{services.title}</Text></h2>
          <Paragraphs items={services.paragraphs} />
          <h3 className="mt-4 text-sm font-medium text-gray-900">{services.listTitle}</h3>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.list.map((text, i) => (
            <li key={text} className="rounded-2xl bg-gray-50 p-6">
              <span aria-hidden="true" className="block mb-2 text-xl font-medium text-gray-400">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className={lead}>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="bg-gray-950 py-16 mb-16">
        <div className={`${wide} ${twoColumns} items-center`}>
          <Photo photo={second} sizes="(max-width: 767px) 100vw, 512px" />
          <div>
            <h2 className="text-2xl font-medium text-white mb-4"><Text>{about.title}</Text></h2>
            <Paragraphs items={about.paragraphs} dark />
            {about.listTitle && about.list && (
              <div className="mt-6">
                <CityAccordion
                  items={[{ title: about.listTitle, content: about.list }]}
                  variant="ciemny"
                  open
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

// Rybnik: najpierw o firmie, rozwijane listy z pionową kreską, etapy budowy w wierszach
function LayoutSiatka({ city }: { city: City }) {
  const { intro, about, specialty, benefits, services } = city.content
  const [first, second] = city.photos
  return (
    <div className="py-16 space-y-16">
      <div className={wide}>
        <Photo photo={first} sizes="(max-width: 1023px) 100vw, 1024px" className="mb-10" />
        <div className={`${lead} text-center space-y-4 md:text-left md:grid md:grid-cols-2 md:gap-12 md:space-y-0`}>
          {intro.map((text) => (
            <p key={text}>
              <Text>{text}</Text>
            </p>
          ))}
        </div>
      </div>
      <section className={narrow}>
        <h2 className={`${heading} mb-4`}><Text>{about.title}</Text></h2>
        <Paragraphs items={about.paragraphs} />
        {about.listTitle && about.list && (
          <div className="mt-8">
            <CityAccordion
              items={[{ title: about.listTitle, content: about.list }]}
              variant="siatka"
              open
            />
          </div>
        )}
      </section>
      <section className={`${wide} ${twoColumns} items-center`}>
        {specialty && (
          <div>
            <h2 className={`${heading} mb-4`}><Text>{specialty.title}</Text></h2>
            <Paragraphs items={specialty.paragraphs} />
          </div>
        )}
        <Photo photo={second} sizes="(max-width: 767px) 100vw, 512px" />
      </section>
      <section className={narrow}>
        <h2 className={`${heading} mb-4`}><Text>{benefits.title}</Text></h2>
        <Paragraphs items={benefits.paragraphs} />
        <div className="mt-8">
          <CityAccordion
            items={[{ title: benefits.listTitle, content: benefits.list }]}
            variant="siatka"
            open
          />
        </div>
      </section>
      <section className={narrow}>
        <h2 className={`${heading} mb-4`}><Text>{services.title}</Text></h2>
        <Paragraphs items={services.paragraphs} />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
          <h3 className="text-sm font-medium text-gray-900 md:pt-4">{services.listTitle}</h3>
          <ol className="md:col-span-2 divide-y divide-gray-200 border-y border-gray-200">
            {services.list.map((text) => (
              <li key={text} className={`${lead} py-4`}>
                {text}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  )
}

function CityLayoutView({ city }: { city: City }) {
  switch (city.layout) {
    case 'karty':
      return <LayoutKarty city={city} />
    case 'ciemny':
      return <LayoutCiemny city={city} />
    case 'siatka':
      return <LayoutSiatka city={city} />
    default:
      return <LayoutLinie city={city} />
  }
}

export default function CityPage({ city }: { city: City }) {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <PageHero
        src={city.image}
        width={city.imageWidth}
        height={city.imageHeight}
        alt={`Nowoczesny dom parterowy z ogrodem zlokalizowany w ${city.loc}`}
        heightClass="md:h-[500px]"
        overlayClass="bg-black/45"
      >
        <p className="text-xs uppercase tracking-widest text-white/60 mb-3">
          S-BUD · {city.name}
        </p>
        <h1 className="text-2xl md:text-4xl font-medium text-white max-w-3xl leading-tight">
          {city.content.heading}
        </h1>
      </PageHero>

      <CityLayoutView city={city} />

      <div className="max-w-4xl mx-auto px-4 pb-16">
        {/* CTA */}
        <div className="bg-gray-50 rounded-2xl p-8 text-center">
          <h2 className="text-xl font-medium text-gray-900 mb-3">
            <Text>{city.content.contact.title}</Text>
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            <Text>{city.content.contact.text}</Text>
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="tel:577282100"
              className="inline-flex items-center justify-center gap-2 bg-gray-900 text-white text-sm px-8 py-3.5 rounded-xl hover:bg-gray-700 transition-colors"
            >
              <PhoneIcon /> Zadzwoń: 577-282-100
            </a>
            <a
              href="mailto:s_bud@onet.pl"
              className="border border-gray-200 text-gray-900 text-sm px-8 py-3.5 rounded-xl hover:bg-gray-100 transition-colors"
            >
              Napisz: s_bud@onet.pl
            </a>
          </div>
        </div>

        <div className="mt-8">
          <Link
            href="/obszar-dzialalnosci"
            className="text-sm text-gray-400 hover:text-gray-900 transition-colors"
          >
            ← Powrót do obszaru działalności
          </Link>
        </div>
      </div>
    </div>
  )
}
