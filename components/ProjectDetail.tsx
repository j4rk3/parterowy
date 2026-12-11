import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { withGarage, withoutGarage } from '@/lib/projects'
import { supabase } from '@/lib/supabase'
import ProjectGallery from '@/components/ProjectGallery'
import ProjectSpecs from '@/components/ProjectSpecs'
import PhoneIcon from '@/components/PhoneIcon'

// Wspolny szablon strony pojedynczego projektu.
// Uzywany przez app/parterowy-z-garazem/[slug] i app/parterowy-bez-garazu/[slug] -
// tamte pliki tylko przekazuja `hasGarage`. Zmiany wygladu strony projektu robimy TUTAJ.

function getVariant(hasGarage: boolean) {
  return hasGarage
    ? {
        projects: withGarage,
        listHref: '/parterowy-z-garazem',
        badge: 'Z garażem',
        phrase: 'z garażem',
      }
    : {
        projects: withoutGarage,
        listHref: '/parterowy-bez-garazu',
        badge: 'Bez garażu',
        phrase: 'bez garażu',
      }
}

export function projectStaticParams(hasGarage: boolean) {
  return getVariant(hasGarage).projects.map((p) => ({ slug: p.slug }))
}

export function projectMetadata(slug: string, hasGarage: boolean): Metadata {
  const variant = getVariant(hasGarage)
  const project = variant.projects.find((p) => p.slug === slug)
  if (!project) return {}

  const title = `${project.name} — dom parterowy ${variant.phrase} ${project.general.usableArea} | S-BUD Wodzisław Śląski`
  const description = `${project.name}: dom parterowy ${variant.phrase}, ${project.general.usableArea} powierzchni użytkowej, ${project.general.rooms} pokoje. Cena od ${project.price.toLocaleString('pl-PL')} zł brutto. ${project.description}`

  const path = `/${hasGarage ? 'parterowy-z-garazem' : 'parterowy-bez-garazu'}/${project.slug}`

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      url: path,
      title,
      description,
      images: [{ url: project.images[0] }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [project.images[0]],
    },
  }
}

export default async function ProjectDetail({
  slug,
  hasGarage,
}: {
  slug: string
  hasGarage: boolean
}) {
  const variant = getVariant(hasGarage)
  const project = variant.projects.find((p) => p.slug === slug)
  if (!project) notFound()

  const { data: priceData } = await supabase
    .from('prices')
    .select('price')
    .eq('slug', slug)
    // gdy Supabase nie odpowiada: bez 3 ponowien (1s+2s+4s), max 3 s i cena z projects.ts
    .retry(false)
    .abortSignal(AbortSignal.timeout(3000))
    .single()

  const price = priceData?.price ?? project.price

  return (
    <div className="bg-white">
      <div className="max-w-6xl mx-auto px-4 pt-28 pb-2">
        <Link
          href={variant.listHref}
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-900 transition-colors mb-4"
        >
          ← Powrót do listy
        </Link>

        {/* Mobile */}
        <div className="lg:hidden">
          {/* 1. Nazwa + cena */}
          <div className="mb-4">
            <div className="inline-flex items-center gap-2 bg-gray-50 text-gray-500 text-xs px-3 py-1.5 rounded-lg mb-2">
              {variant.badge}
            </div>
            <h1 className="text-2xl font-medium text-gray-900 mb-1">
              {project.name}
            </h1>
            <div className="text-3xl font-medium text-gray-900 mb-1">
              {price.toLocaleString('pl-PL')} zł
            </div>
            <p className="text-xs text-gray-400">cena brutto</p>
          </div>

          {/* 2. Zdjęcia */}
          <div className="mb-4">
            <ProjectGallery images={project.images} name={project.name} />
          </div>

          {/* 3. Podstawowe info */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="text-sm font-medium text-gray-900">
                {project.general.usableArea}
              </div>
              <div className="text-xs text-gray-400">Pow. użytkowa</div>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="text-sm font-medium text-gray-900">
                {project.general.buildingArea}
              </div>
              <div className="text-xs text-gray-400">Pow. zabudowy</div>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="text-sm font-medium text-gray-900">
                {project.general.rooms} pokoje
              </div>
              <div className="text-xs text-gray-400">Ilość pokoi</div>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="text-sm font-medium text-gray-900">
                {project.general.type}
              </div>
              <div className="text-xs text-gray-400">Typ domu</div>
            </div>
          </div>

          {/* 5. Opis */}
          <div className="mb-6">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">
              Opis
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* 6. Strefy */}
          <div className="mb-6">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">
              Strefy
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              {project.zones}
            </p>
          </div>

          {/* 7. Szczegóły: działka, powierzchnia użytkowa + rzut, cena */}
          <ProjectSpecs project={project} />

          {/* Wirtualny spacer — na dole strony */}
          {project.kulaUrls && project.kulaUrls.length > 0 ? (
            <div className="mt-6 mb-6 flex flex-col gap-6">
              {project.kulaUrls.map((kula) => (
                <div key={kula.url}>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">
                    Wirtualny spacer — {kula.label}
                  </p>
                  <div className="rounded-2xl overflow-hidden border border-gray-100">
                    <iframe
                      src={kula.url}
                      frameBorder={0}
                      scrolling="no"
                      allow="xr-spatial-tracking;gyroscope;accelerometer;autoplay;microphone;camera"
                      allowFullScreen
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: '260px',
                        background: '#000',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            project.kulaUrl && (
              <div className="mt-6 mb-6">
                <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">
                  Wirtualny spacer
                </p>
                <div className="rounded-2xl overflow-hidden border border-gray-100">
                  <iframe
                    src={project.kulaUrl}
                    frameBorder={0}
                    scrolling="no"
                    allow="xr-spatial-tracking;gyroscope;accelerometer;autoplay;microphone;camera"
                    allowFullScreen
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '260px',
                      background: '#000',
                    }}
                  />
                </div>
              </div>
            )
          )}

          {/* 13. Kontakt */}
          <div className="flex gap-3">
            <a
              href="tel:577282100"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-gray-900 text-white text-sm py-3 rounded-xl hover:bg-gray-700 transition-colors"
            >
              <PhoneIcon /> Zadzwoń
            </a>
            <a
              href="mailto:s_bud@onet.pl"
              className="flex-1 border border-gray-200 text-gray-900 text-sm text-center py-3 rounded-xl hover:bg-gray-50 transition-colors"
            >
              Napisz
            </a>
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-3 gap-8 mb-16">
            <div className="col-span-2">
              <ProjectGallery images={project.images} name={project.name} />
            </div>
            <div className="col-span-1">
              <div className="border border-gray-100 rounded-2xl p-6 sticky top-28">
                <div className="inline-flex items-center gap-2 bg-gray-50 text-gray-500 text-xs px-3 py-1.5 rounded-lg mb-4">
                  {variant.badge}
                </div>
                <h1 className="text-2xl font-medium text-gray-900 mb-1">
                  {project.name}
                </h1>
                <div className="text-3xl font-medium text-gray-900 mb-1">
                  {price.toLocaleString('pl-PL')} zł
                </div>
                <p className="text-sm text-gray-400 mb-6">cena brutto</p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-gray-50 rounded-xl p-3">
                    <div className="text-sm font-medium text-gray-900">
                      {project.general.usableArea}
                    </div>
                    <div className="text-xs text-gray-400">Pow. użytkowa</div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3">
                    <div className="text-sm font-medium text-gray-900">
                      {project.general.buildingArea}
                    </div>
                    <div className="text-xs text-gray-400">Pow. zabudowy</div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3">
                    <div className="text-sm font-medium text-gray-900">
                      {project.general.rooms} pokoje
                    </div>
                    <div className="text-xs text-gray-400">Ilość pokoi</div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3">
                    <div className="text-sm font-medium text-gray-900">
                      {project.general.type}
                    </div>
                    <div className="text-xs text-gray-400">Typ domu</div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3">
                    <div className="text-sm font-medium text-gray-900">
                      {project.plotDimensions.width}
                    </div>
                    <div className="text-xs text-gray-400">Min. szerokość</div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3">
                    <div className="text-sm font-medium text-gray-900">
                      {project.plotDimensions.length}
                    </div>
                    <div className="text-xs text-gray-400">Min. długość</div>
                  </div>
                </div>
                <a
                  href="tel:577282100"
                  className="flex w-full items-center justify-center gap-2 bg-gray-900 text-white text-sm py-3.5 rounded-xl hover:bg-gray-700 transition-colors mb-3"
                >
                  <PhoneIcon /> Zadzwoń: 577-282-100
                </a>
                <a
                  href="mailto:s_bud@onet.pl"
                  className="block w-full border border-gray-200 text-gray-900 text-sm text-center py-3.5 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Napisz: s_bud@onet.pl
                </a>
              </div>
            </div>
          </div>

          <div className="mb-10">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">
              Opis
            </p>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              {project.description}
            </p>
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">
              Strefy
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              {project.zones}
            </p>
          </div>

          <ProjectSpecs project={project} />

          {/* Wirtualny spacer — na dole strony */}
          {project.kulaUrls && project.kulaUrls.length > 0 ? (
            <div className="mt-16 flex flex-col gap-10">
              {project.kulaUrls.map((kula) => (
                <div key={kula.url}>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-6">
                    Wirtualny spacer — {kula.label}
                  </p>
                  <div className="rounded-2xl overflow-hidden border border-gray-100">
                    <iframe
                      src={kula.url}
                      frameBorder={0}
                      scrolling="no"
                      allow="xr-spatial-tracking;gyroscope;accelerometer;autoplay;microphone;camera"
                      allowFullScreen
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: '500px',
                        background: '#000',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            project.kulaUrl && (
              <div className="mt-16">
                <p className="text-xs uppercase tracking-widest text-gray-400 mb-6">
                  Wirtualny spacer
                </p>
                <div className="rounded-2xl overflow-hidden border border-gray-100">
                  <iframe
                    src={project.kulaUrl}
                    frameBorder={0}
                    scrolling="no"
                    allow="xr-spatial-tracking;gyroscope;accelerometer;autoplay;microphone;camera"
                    allowFullScreen
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '500px',
                      background: '#000',
                    }}
                  />
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  )
}
