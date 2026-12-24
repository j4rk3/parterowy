import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import CityAccordion from '@/components/CityAccordion'
import PageHero from '@/components/PageHero'
import PhoneIcon from '@/components/PhoneIcon'

import { type City, type CityPhoto } from '@/lib/cities'

export { cities, getCity, type City } from '@/lib/cities'

export function cityMetadata(city: City): Metadata {
  return {
    title: `Firma budowlana ${city.name} — Domy parterowe od projektu po wykończenie | S-BUD`,
    description: `Budujemy domy parterowe w ${city.loc} i okolicach — od projektu, przez fundamenty, po stan deweloperski i pełne wykończenie. Sprawdź ofertę firmy budowlanej S-BUD.`,
    alternates: { canonical: `/${city.slug}` },
    openGraph: {
      title: `Firma budowlana ${city.name} — Domy parterowe od projektu po wykończenie`,
      description: `Budujemy domy parterowe w ${city.loc} i okolicach — od projektu po pełne wykończenie wnętrz.`,
      url: `/${city.slug}`,
      images: [{ url: city.image }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Firma budowlana ${city.name} — Domy parterowe od projektu po wykończenie`,
      description: `Budujemy domy parterowe w ${city.loc} i okolicach — od projektu po pełne wykończenie wnętrz.`,
      images: [city.image],
    },
  }
}

function accordionItems(city: City) {
  return [
  {
    title: 'Komfort i dostępność',
    content:
      'Dom bez schodów to ogromna wygoda. Parterowa zabudowa sprawdza się świetnie w przypadku rodzin z dziećmi, seniorów i osób z ograniczeniami ruchowymi. Wszystkie pomieszczenia są w zasięgu ręki – bez barier architektonicznych.',
  },
  {
    title: 'Przemyślane rozplanowanie przestrzeni',
    content:
      `Domy parterowe w ${city.loc} charakteryzują się elastycznym i ergonomicznym układem. Otwarta kuchnia z jadalnią, przestronny salon, wygodne sypialnie, miejsce na garderobę czy gabinet – wszystko zaplanowane tak, by codzienne życie było po prostu wygodne.`,
  },
  {
    title: 'Niższe koszty i szybsza realizacja',
    content:
      'Z uwagi na mniejszą ilość materiałów konstrukcyjnych oraz brak skomplikowanych stropów i schodów, budowa domu parterowego jest tańsza i przebiega znacznie sprawniej. To także niższe koszty ogrzewania i eksploatacji w przyszłości.',
  },
  {
    title: 'Zgrany zespół specjalistów',
    content:
      'Tworzymy zespół doświadczonych fachowców – murarzy, cieśli, elektryków, hydraulików i wykończeniowców. Każdy etap nadzorowany jest przez kierownika budowy.',
  },
  {
    title: 'Transparentne warunki współpracy',
    content:
      'Przed rozpoczęciem inwestycji otrzymujesz od nas kosztorys, harmonogram i szczegółowy zakres prac. Bez ukrytych kosztów, bez zaskoczeń.',
  },
  {
    title: 'Elastyczność i doradztwo',
    content:
      'Dostosowujemy się do Twoich potrzeb i budżetu. Służymy wsparciem i doradzamy najlepsze rozwiązania techniczne i architektoniczne.',
  },
]
}

const processSteps = [
  {
    title: 'Wybór projektu i konsultacje',
    text: 'Rozpoczynamy od rozmowy. Pomagamy dobrać gotowy projekt domu lub wspólnie z architektem tworzymy nowy – w pełni dopasowany do działki i potrzeb klienta. Uwzględniamy funkcjonalność, budżet i styl życia inwestora.',
  },
  {
    title: 'Dokumentacja i pozwolenia',
    text: 'Nasza firma remontowo-budowlana zajmuje się formalnościami. Przygotowujemy dokumentację techniczną, pomagamy uzyskać pozwolenie na budowę, koordynujemy uzgodnienia z gestorami mediów oraz urzędami.',
  },
  {
    title: 'Roboty ziemne i fundamenty',
    text: 'Po wytyczeniu budynku przystępujemy do robót ziemnych. Fundamenty są kluczowe – wykonujemy je z pełną precyzją i zgodnie z wymogami geotechnicznymi. To podstawa trwałości całej konstrukcji.',
  },
  {
    title: 'Prace wykończeniowe – dom pod klucz',
    text: 'W ramach realizacji inwestycji oferujemy kompleksowe prace wykończeniowe, dzięki którym Twój dom parterowy będzie gotowy do zamieszkania bez potrzeby angażowania dodatkowych ekip.',
  },
]

const lead = 'text-gray-600 text-sm leading-relaxed'
const heading = 'text-2xl font-medium text-gray-900'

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

function Intro({ city, className = '' }: { city: City; className?: string }) {
  return (
    <div className={`${lead} text-center space-y-4 ${className}`}>
      <p>
        Budowa domu to jedna z najważniejszych życiowych decyzji. Własny dom
        oznacza nie tylko przestrzeń, ale też bezpieczeństwo, niezależność i
        poczucie stabilizacji. W naszej ofercie jako firma budowlana {city.name} –
        domy parterowe stanowią jeden z kluczowych obszarów działalności.
        Specjalizujemy się w kompleksowej realizacji inwestycji budowlanych,
        zapewniając pełne wsparcie na każdym etapie – od wyboru projektu po
        oddanie gotowego domu do użytku.
      </p>
      <p>
        Jako lokalna firma remontowo-budowlana z {city.gen} działamy z pasją i
        zaangażowaniem. Współpracujemy z klientami indywidualnymi i oferujemy
        usługi budowlane najwyższej jakości. Tworzymy domy, które łączą
        nowoczesną architekturę z praktycznymi rozwiązaniami.
      </p>
    </div>
  )
}

function WhyText({ city, dark = false }: { city: City; dark?: boolean }) {
  return (
    <>
      <h2 className={`text-2xl font-medium mb-4 ${dark ? 'text-white' : 'text-gray-900'}`}>
        Dlaczego warto postawić na dom parterowy?
      </h2>
      <p className={`text-sm leading-relaxed ${dark ? 'text-white/70' : 'text-gray-600'}`}>
        Domy parterowe {city.name} to obecnie jedno z najczęściej wybieranych
        rozwiązań architektonicznych na Śląsku. Wygodne, funkcjonalne,
        ekonomiczne i szybkie w budowie – idealnie wpisują się w oczekiwania
        nowoczesnych rodzin.
      </p>
    </>
  )
}

function ProcessText({ city }: { city: City }) {
  return (
    <>
      <h2 className={`${heading} mb-4`}>
        Jak wygląda proces budowlany w naszej firmie?
      </h2>
      <p className={lead}>
        Wybierając naszą firmę budowlaną z {city.gen}, masz pewność, że cały
        proces budowy przebiegnie sprawnie, bez niepotrzebnych opóźnień i
        stresu. Każdy klient otrzymuje wsparcie zespołu specjalistów na każdym
        etapie inwestycji.
      </p>
    </>
  )
}

function AboutText({ city }: { city: City }) {
  return (
    <>
      <h2 className={`${heading} mb-4`}>
        Firma budowlana {city.name} – Domy parterowe dla wymagających
      </h2>
      <p className={lead}>
        Jesteśmy doświadczoną firmą budowlaną z {city.gen}, która od lat
        realizuje inwestycje mieszkaniowe dla klientów indywidualnych.
        Specjalizujemy się w budowie domów jednorodzinnych – przede wszystkim
        parterowych. Nasze realizacje znajdziesz w Wodzisławiu Śląskim,
        Rybniku, Żorach, Jastrzębiu-Zdroju i okolicznych miejscowościach.
        Działamy jako firma remontowo-budowlana, zapewniając kompleksową
        obsługę – od prac ziemnych, przez konstrukcję, aż po pełne
        wykończenia wnętrz.
      </p>
    </>
  )
}

function QualityText({ city }: { city: City }) {
  return (
    <>
      <h2 className={`${heading} mb-4`}>
        Firma budowlana {city.name} – Domy parterowe z gwarancją jakości
      </h2>
      <p className={lead}>
        Nasze domy parterowe to gwarancja jakości, funkcjonalności i
        trwałości. Dla nas nie ma dwóch takich samych inwestycji – do każdej
        podchodzimy indywidualnie, a zadowolenie klienta jest dla nas
        największym sukcesem.
      </p>
    </>
  )
}

const narrow = 'max-w-4xl mx-auto px-4'
const wide = 'max-w-5xl mx-auto px-4'
const twoColumns = 'grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12'

type LayoutProps = { city: City }

// Wodzisław Śląski: nagłówek po lewej, rozwijane linie po prawej, para zdjęć obok siebie
function LayoutLinie({ city }: LayoutProps) {
  const items = accordionItems(city)
  const [first, ...rest] = city.photos
  return (
    <div className="py-16 space-y-16">
      <div className={narrow}>
        <Intro city={city} className="md:text-left" />
      </div>
      <div className={wide}>
        <Photo photo={first} sizes="(max-width: 1023px) 100vw, 1024px" />
      </div>
      <section className={`${wide} ${twoColumns}`}>
        <div>
          <WhyText city={city} />
        </div>
        <CityAccordion items={items.slice(0, 3)} variant="linie" />
      </section>
      <section className={wide}>
        <div className="max-w-3xl mb-8">
          <ProcessText city={city} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {processSteps.map((step) => (
            <div key={step.title} className="border-t-2 border-gray-900 pt-4">
              <h3 className="text-sm font-medium text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>
      </section>
      <div className={wide}>
        <PhotoRow photos={rest} />
      </div>
      <section className={`${wide} ${twoColumns}`}>
        <div>
          <AboutText city={city} />
        </div>
        <CityAccordion items={items.slice(3)} variant="linie" />
      </section>
      <section className={wide}>
        <QualityText city={city} />
      </section>
    </div>
  )
}

// Żory: zdjęcie obok wstępu, proces jako oś kroków, rozwijane teksty w szarych kartach
function LayoutKarty({ city }: LayoutProps) {
  const items = accordionItems(city)
  const [first, second] = city.photos
  return (
    <div className="py-16 space-y-16">
      <div className={`${wide} ${twoColumns} items-center`}>
        <Photo photo={first} sizes="(max-width: 767px) 100vw, 512px" className="md:order-2" />
        <Intro city={city} className="md:text-left" />
      </div>
      <section className={narrow}>
        <div className="mb-10">
          <ProcessText city={city} />
        </div>
        <ol>
          {processSteps.map((step, i) => (
            <li key={step.title} className="relative flex gap-5 pb-8 last:pb-0 group">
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
              <div className="pt-2">
                <h3 className="text-sm font-medium text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className={narrow}>
        <div className="mb-8">
          <WhyText city={city} />
        </div>
        <CityAccordion items={items.slice(0, 3)} variant="karty" />
      </section>
      <div className={narrow}>
        <Photo photo={second} />
      </div>
      <section className={narrow}>
        <div className="mb-8">
          <AboutText city={city} />
        </div>
        <CityAccordion items={items.slice(3)} variant="karty" />
      </section>
      <section className={narrow}>
        <QualityText city={city} />
      </section>
    </div>
  )
}

// Jastrzębie-Zdrój: ciemny pas z numerowanymi rozwijanymi tekstami, proces w szarych polach
function LayoutCiemny({ city }: LayoutProps) {
  const items = accordionItems(city)
  const [first, second] = city.photos
  return (
    <div className="py-16 space-y-16">
      <div className={narrow}>
        <Intro city={city} />
      </div>
      <section className="bg-gray-950 py-16">
        <div className={narrow}>
          <div className="mb-8 text-center">
            <WhyText city={city} dark />
          </div>
          <CityAccordion items={items.slice(0, 3)} variant="ciemny" />
        </div>
      </section>
      <div className={wide}>
        <Photo photo={first} sizes="(max-width: 1023px) 100vw, 1024px" />
      </div>
      <section className={narrow}>
        <div className="mb-8">
          <AboutText city={city} />
        </div>
      </section>
      <section className="bg-gray-950 py-16">
        <div className={narrow}>
          <CityAccordion items={items.slice(3)} variant="ciemny" start={4} />
        </div>
      </section>
      <section className={wide}>
        <div className="max-w-3xl mx-auto mb-8 text-center">
          <ProcessText city={city} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {processSteps.map((step) => (
            <div key={step.title} className="rounded-2xl bg-gray-50 p-6">
              <h3 className="text-sm font-medium text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className={`${wide} ${twoColumns} items-center`}>
        <Photo photo={second} sizes="(max-width: 767px) 100vw, 512px" />
        <div>
          <QualityText city={city} />
        </div>
      </section>
    </div>
  )
}

// Rybnik: najpierw o firmie, rozwijane teksty z pionową kreską, proces jako tabela
function LayoutSiatka({ city }: LayoutProps) {
  const items = accordionItems(city)
  const [first, second] = city.photos
  return (
    <div className="py-16 space-y-16">
      <div className={wide}>
        <Photo photo={first} sizes="(max-width: 1023px) 100vw, 1024px" className="mb-10" />
        <Intro
          city={city}
          className="md:text-left md:grid md:grid-cols-2 md:gap-12 md:space-y-0"
        />
      </div>
      <section className={narrow}>
        <div className="mb-8">
          <AboutText city={city} />
        </div>
        <CityAccordion items={items.slice(3)} variant="siatka" />
      </section>
      <section className={`${wide} ${twoColumns} items-center`}>
        <div>
          <QualityText city={city} />
        </div>
        <Photo photo={second} sizes="(max-width: 767px) 100vw, 512px" />
      </section>
      <section className={narrow}>
        <div className="mb-8">
          <WhyText city={city} />
        </div>
        <CityAccordion items={items.slice(0, 3)} variant="siatka" />
      </section>
      <section className={narrow}>
        <div className="mb-8">
          <ProcessText city={city} />
        </div>
        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {processSteps.map((step) => (
            <div key={step.title} className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-8 py-6">
              <h3 className="text-sm font-medium text-gray-900">{step.title}</h3>
              <p className="md:col-span-2 text-sm text-gray-500 leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

const layouts = {
  linie: LayoutLinie,
  karty: LayoutKarty,
  ciemny: LayoutCiemny,
  siatka: LayoutSiatka,
}

export default function CityPage({ city }: { city: City }) {
  const Layout = layouts[city.layout]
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
          Firma budowlana {city.name} – Domy parterowe od projektu po wykończenie
        </h1>
      </PageHero>

      <Layout city={city} />

      <div className="max-w-4xl mx-auto px-4 pb-16">
        {/* CTA */}
        <div className="bg-gray-50 rounded-2xl p-8 text-center">
          <h2 className="text-xl font-medium text-gray-900 mb-3">
            Skontaktuj się z nami
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            Zrealizuj swój dom parterowy w {city.loc} z firmą S-BUD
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
