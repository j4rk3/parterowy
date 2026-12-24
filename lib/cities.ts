// Podstrony lokalne (SEO): /dom-parterowy-<miasto>. Szablon: components/CityPage.tsx
export type CityPhoto = {
  src: string
  width: number
  height: number
  alt: string
}

// Układ podstrony (kolejność sekcji, ułożenie zdjęć, wygląd rozwijanych tekstów)
export type CityLayout = 'linie' | 'karty' | 'ciemny' | 'siatka'

export type City = {
  slug: string // np. 'dom-parterowy-rybnik'
  name: string // mianownik: 'Rybnik'
  loc: string // miejscownik (w ...): 'Rybniku'
  gen: string // dopełniacz (z ...): 'Rybnika'
  image: string // zdjęcie w nagłówku i na karcie w /obszar-dzialalnosci
  imageWidth: number
  imageHeight: number
  layout: CityLayout
  photos: CityPhoto[] // zdjęcia w treści; każde tylko w jednym mieście
}

export const cities: City[] = [
  {
    slug: 'dom-parterowy-wodzislaw-slaski',
    name: 'Wodzisław Śląski',
    loc: 'Wodzisławiu Śląskim',
    gen: 'Wodzisławia Śląskiego',
    image: '/images/obszar-dzialalnosci/swd.png',
    imageWidth: 1672,
    imageHeight: 941,
    layout: 'linie',
    photos: [
      {
        src: '/images/obszar-dzialalnosci/miasta/wodzislaw-slaski-1.jpg',
        width: 1600,
        height: 902,
        alt: 'Dom parterowy z garażem w jesiennym ogrodzie',
      },
      {
        src: '/images/obszar-dzialalnosci/miasta/wodzislaw-slaski-2.jpg',
        width: 1448,
        height: 1086,
        alt: 'Osiedle domów parterowych z lotu ptaka, na dachu panele fotowoltaiczne',
      },
      {
        src: '/images/obszar-dzialalnosci/miasta/wodzislaw-slaski-3.jpg',
        width: 1600,
        height: 900,
        alt: 'Wejście do domu parterowego z elewacją z drewna',
      },
    ],
  },
  {
    slug: 'dom-parterowy-zory',
    name: 'Żory',
    loc: 'Żorach',
    gen: 'Żor',
    image: '/images/obszar-dzialalnosci/zory.jpg',
    imageWidth: 1448,
    imageHeight: 1086,
    layout: 'karty',
    photos: [
      {
        src: '/images/obszar-dzialalnosci/miasta/zory-1.jpg',
        width: 1197,
        height: 673,
        alt: 'Dom parterowy z garażem i ogrodem widziany z góry',
      },
      {
        src: '/images/obszar-dzialalnosci/miasta/zory-2.jpg',
        width: 1448,
        height: 1086,
        alt: 'Zadaszony taras domu parterowego z widokiem na basen',
      },
    ],
  },
  {
    slug: 'dom-parterowy-jastrzebie-zdroj',
    name: 'Jastrzębie-Zdrój',
    loc: 'Jastrzębiu-Zdroju',
    gen: 'Jastrzębia-Zdroju',
    image: '/images/obszar-dzialalnosci/jbie.png',
    imageWidth: 1672,
    imageHeight: 941,
    layout: 'ciemny',
    photos: [
      {
        src: '/images/obszar-dzialalnosci/miasta/jastrzebie-zdroj-1.jpg',
        width: 1600,
        height: 779,
        alt: 'Dom parterowy z garażem o zachodzie słońca',
      },
      {
        src: '/images/obszar-dzialalnosci/miasta/jastrzebie-zdroj-2.jpg',
        width: 1448,
        height: 1086,
        alt: 'Dom parterowy w zimowej scenerii',
      },
    ],
  },
  {
    slug: 'dom-parterowy-rybnik',
    name: 'Rybnik',
    loc: 'Rybniku',
    gen: 'Rybnika',
    image: '/images/obszar-dzialalnosci/rybnik.jpg',
    imageWidth: 1670,
    imageHeight: 941,
    layout: 'siatka',
    photos: [
      {
        src: '/images/obszar-dzialalnosci/miasta/rybnik-1.jpg',
        width: 1600,
        height: 777,
        alt: 'Ulica z domami parterowymi',
      },
      {
        src: '/images/obszar-dzialalnosci/miasta/rybnik-2.jpg',
        width: 1448,
        height: 1086,
        alt: 'Dom parterowy z pompą ciepła i podjazdem z kostki',
      },
    ],
  },
]

export function getCity(slug: string): City {
  const city = cities.find((c) => c.slug === slug)
  if (!city) throw new Error(`Brak miasta: ${slug}`)
  return city
}
