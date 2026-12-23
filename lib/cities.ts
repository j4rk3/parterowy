// Podstrony lokalne (SEO): /dom-parterowy-<miasto>. Szablon: components/CityPage.tsx
export type City = {
  slug: string // np. 'dom-parterowy-rybnik'
  name: string // mianownik: 'Rybnik'
  loc: string // miejscownik (w ...): 'Rybniku'
  gen: string // dopełniacz (z ...): 'Rybnika'
  image: string // zdjęcie w nagłówku i na karcie w /obszar-dzialalnosci
  imageWidth: number
  imageHeight: number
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
  },
  {
    slug: 'dom-parterowy-zory',
    name: 'Żory',
    loc: 'Żorach',
    gen: 'Żor',
    image: '/images/obszar-dzialalnosci/zory.jpg',
    imageWidth: 1448,
    imageHeight: 1086,
  },
  {
    slug: 'dom-parterowy-jastrzebie-zdroj',
    name: 'Jastrzębie-Zdrój',
    loc: 'Jastrzębiu-Zdroju',
    gen: 'Jastrzębia-Zdroju',
    image: '/images/obszar-dzialalnosci/jbie.png',
    imageWidth: 1672,
    imageHeight: 941,
  },
  {
    slug: 'dom-parterowy-rybnik',
    name: 'Rybnik',
    loc: 'Rybniku',
    gen: 'Rybnika',
    image: '/images/obszar-dzialalnosci/rybnik.jpg',
    imageWidth: 1670,
    imageHeight: 941,
  },
]

export function getCity(slug: string): City {
  const city = cities.find((c) => c.slug === slug)
  if (!city) throw new Error(`Brak miasta: ${slug}`)
  return city
}
