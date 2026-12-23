import Image from 'next/image'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import { cities } from '@/lib/cities'

export const metadata = {
  title: 'Obszar działalności — S-BUD Wodzisław Śląski',
  description:
    'Nasze domy parterowe możecie zobaczyć w następujących lokalizacjach: Wodzisław Śląski, Jastrzębie-Zdrój, Żory, Rybnik i okolice.',
  alternates: { canonical: '/obszar-dzialalnosci' },
}

export default function ObszarDzialalnosci() {
  return (
    <div className="bg-white min-h-screen">
      <PageHero
        src="/images/obszar-dzialalnosci/landing.jpg"
        width={1774}
        height={887}
        alt="Obszar działalności S-BUD"
        heightClass="md:h-96"
        overlayClass="bg-black/40"
        cropDriveway
      >
        <h1 className="text-3xl md:text-5xl font-medium text-white">
          Obszar działalności
        </h1>
      </PageHero>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <p className="text-gray-600 text-base leading-relaxed mb-10">
          Nasze domy parterowe możecie zobaczyć w następujących lokalizacjach:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cities.map((city) => (
            <Link
              key={city.slug}
              href={`/${city.slug}`}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white hover:shadow-md transition-all duration-300"
            >
              <div className="relative md:h-56 overflow-hidden">
                <Image
                  src={city.image}
                  alt={`Firma budowlana ${city.name}`}
                  width={city.imageWidth}
                  height={city.imageHeight}
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="w-full h-auto md:h-full md:object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">
                  Lokalizacja
                </p>
                <h2 className="text-base font-medium text-gray-900 mb-1">
                  Firma budowlana {city.name}
                </h2>
                <p className="text-sm text-gray-500 mb-4">
                  Domy parterowe w {city.loc} i okolicach
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{city.name} i okolice</span>
                  <span className="text-gray-400 group-hover:text-gray-900 transition-colors">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
