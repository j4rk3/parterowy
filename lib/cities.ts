// Podstrony lokalne (SEO): /dom-parterowy-<miasto>. Szablon: components/CityPage.tsx
export type CityPhoto = {
  src: string
  width: number
  height: number
  alt: string
}

// Układ podstrony (kolejność sekcji, ułożenie zdjęć, wygląd rozwijanych tekstów)
export type CityLayout = 'linie' | 'karty' | 'ciemny' | 'siatka'

type Section = {
  title: string
  paragraphs: string[]
}

type ListSection = Section & {
  listTitle: string
  list: string[]
}

// Własny tekst miasta
export type CityContent = {
  heading: string // nagłówek strony i tytuł w Google
  intro: string[]
  benefits: ListSection
  specialty?: Section
  services: ListSection
  about: Section & Partial<ListSection>
  contact: { title: string; text: string }
}

export type City = {
  slug: string // np. 'dom-parterowy-rybnik'
  name: string // mianownik: 'Rybnik'
  loc: string // miejscownik (w ...): 'Rybniku'
  gen: string // dopełniacz (z ...): 'Rybnika'
  image: string // zdjęcie w nagłówku i na karcie w /obszar-dzialalnosci
  imageWidth: number
  imageHeight: number
  layout: CityLayout
  content: CityContent
  photos: CityPhoto[] // zdjęcia w treści; każde tylko w jednym mieście
}

const zory: CityContent = {
  heading:
    'Firma budowlana Żory – nowoczesne domy parterowe od projektu po realizację',
  intro: [
    'Marzysz o własnym domu, który będzie połączeniem nowoczesnej architektury, komfortu i funkcjonalności? S-BUD to doświadczona firma budowlana działająca na terenie Żor i okolic. Specjalizujemy się w budowie domów jednorodzinnych, ze szczególnym uwzględnieniem nowoczesnych domów parterowych.',
    'Od lat realizujemy inwestycje mieszkaniowe, zapewniając klientom profesjonalne wsparcie na kolejnych etapach budowy. Stawiamy na sprawdzone technologie, solidne wykonanie i rozwiązania dopasowane do potrzeb przyszłych mieszkańców.',
  ],
  benefits: {
    title: 'Domy parterowe Żory – komfort na co dzień',
    paragraphs: [
      'Dom parterowy to rozwiązanie, które cieszy się coraz większym zainteresowaniem wśród inwestorów. Brak schodów, wygodny układ pomieszczeń i bezpośrednie połączenie wnętrza z ogrodem sprawiają, że taki dom doskonale sprawdza się zarówno dla rodzin z dziećmi, jak i osób ceniących komfortową przestrzeń.',
    ],
    listTitle: 'W naszych realizacjach stawiamy na:',
    list: [
      'funkcjonalny podział strefy dziennej i prywatnej,',
      'nowoczesną i ponadczasową architekturę,',
      'energooszczędne rozwiązania,',
      'wysoką jakość materiałów budowlanych,',
      'praktyczne wykorzystanie dostępnej powierzchni.',
    ],
  },
  services: {
    title: 'Budowa domu w Żorach – kompleksowa realizacja inwestycji',
    paragraphs: [
      'W S-BUD wiemy, że budowa domu wymaga dobrej organizacji i doświadczenia. Dlatego dbamy o sprawny przebieg prac oraz koordynację poszczególnych etapów inwestycji.',
    ],
    listTitle: 'Nasze usługi obejmują:',
    list: [
      'doradztwo i pomoc przy wyborze projektu,',
      'przygotowanie inwestycji do realizacji,',
      'roboty ziemne i wykonanie fundamentów,',
      'budowę konstrukcji budynku,',
      'wykonanie dachu i pokrycia dachowego,',
      'prace instalacyjne i wykończeniowe – zgodnie z ustalonym zakresem.',
    ],
  },
  about: {
    title: 'S-BUD – doświadczenie i solidność w budownictwie',
    paragraphs: [
      'Od blisko 20 lat działamy w branży budowlanej, realizując projekty dla klientów indywidualnych. Nasze doświadczenie pozwala nam dobierać rozwiązania odpowiadające zarówno wymaganiom technicznym, jak i oczekiwaniom inwestorów.',
      'Działamy w Żorach oraz okolicznych miejscowościach, oferując profesjonalne podejście, rzetelność i indywidualne podejście do każdej inwestycji.',
    ],
  },
  contact: {
    title: 'Planujesz budowę domu w Żorach?',
    text: 'Skontaktuj się z S-BUD. Porozmawiajmy o Twoich planach i możliwościach realizacji wymarzonego domu parterowego. Pomożemy Ci przejść przez kolejne etapy inwestycji i stworzyć przestrzeń dopasowaną do Twojego stylu życia.',
  },
}

const wodzislaw: CityContent = {
  heading:
    'Firma budowlana Wodzisław Śląski – budowa domów parterowych i jednorodzinnych',
  intro: [
    'Szukasz sprawdzonej firmy budowlanej w Wodzisławiu Śląskim, która pomoże Ci zrealizować marzenie o własnym domu? S-BUD od blisko 20 lat działa w branży budowlanej, realizując inwestycje mieszkaniowe dla klientów indywidualnych.',
    'Specjalizujemy się w budowie nowoczesnych domów jednorodzinnych, w szczególności domów parterowych. Łączymy praktyczne rozwiązania konstrukcyjne z nowoczesną architekturą, dbając o jakość wykonania i trwałość budynków.',
  ],
  benefits: {
    title: 'Domy parterowe Wodzisław Śląski – funkcjonalność i nowoczesny design',
    paragraphs: [
      'Dom parterowy to propozycja dla osób, które cenią wygodę, przestrzeń i swobodę użytkowania. Wszystkie pomieszczenia znajdują się na jednej kondygnacji, co pozwala stworzyć komfortowy układ bez konieczności korzystania ze schodów.',
      'Budujemy domy, w których liczy się każdy metr powierzchni.',
    ],
    listTitle: 'Zwracamy uwagę na:',
    list: [
      'ergonomiczny układ pomieszczeń,',
      'przestronne i dobrze doświetlone wnętrza,',
      'nowoczesną bryłę architektoniczną,',
      'odpowiednią izolację termiczną,',
      'funkcjonalne połączenie domu z ogrodem.',
    ],
  },
  services: {
    title: 'Budowa domu od podstaw – kompleksowe usługi budowlane',
    paragraphs: [
      'Realizacja domu jednorodzinnego to wiele etapów, które muszą być odpowiednio zaplanowane i wykonane. S-BUD zapewnia wsparcie w organizacji inwestycji oraz realizacji prac budowlanych.',
    ],
    listTitle: 'Zakres współpracy może obejmować:',
    list: [
      'doradztwo w zakresie wyboru projektu,',
      'przygotowanie terenu i roboty ziemne,',
      'wykonanie fundamentów,',
      'budowę ścian i konstrukcji budynku,',
      'wykonanie dachów płaskich i izolacji,',
      'prace budowlane i wykończeniowe zgodnie z ustalonym zakresem.',
    ],
  },
  about: {
    title: 'S-BUD – lokalna firma budowlana z doświadczeniem',
    paragraphs: [
      'Działamy na terenie Wodzisławia Śląskiego, Rybnika, Jastrzębia-Zdroju, Żor i okolicznych miejscowości. Blisko 20 lat doświadczenia pozwoliło nam zdobyć praktyczną wiedzę i wypracować standardy, które wykorzystujemy przy realizacji kolejnych projektów.',
      'Naszym priorytetem jest solidność, odpowiednia organizacja prac i rozwiązania dopasowane do charakteru każdej inwestycji.',
    ],
  },
  contact: {
    title: 'Planujesz budowę domu w Wodzisławiu Śląskim?',
    text: 'Wybierz S-BUD i rozpocznij realizację swojej inwestycji z doświadczonym partnerem. Skontaktuj się z nami, przedstaw swoje oczekiwania i dowiedz się, jak możemy pomóc w budowie Twojego wymarzonego domu.',
  },
}

const jastrzebie: CityContent = {
  heading:
    'Firma budowlana Jastrzębie-Zdrój – budujemy nowoczesne domy jednorodzinne',
  intro: [
    'Własny dom to inwestycja na lata. Dlatego jego budowa powinna być powierzona firmie, która łączy doświadczenie, wiedzę techniczną i odpowiedzialne podejście do realizacji. S-BUD to firma budowlana obsługująca klientów z Jastrzębia-Zdroju i okolic, specjalizująca się w budowie nowoczesnych domów jednorodzinnych.',
    'Realizujemy inwestycje z myślą o wygodzie przyszłych mieszkańców, trwałości konstrukcji i estetyce wykonania. Szczególne miejsce w naszej ofercie zajmują domy parterowe o nowoczesnej bryle, w tym budynki z dachami płaskimi.',
  ],
  benefits: {
    title: 'Nowoczesne domy parterowe – Jastrzębie-Zdrój i okolice',
    paragraphs: [
      'Współczesne budownictwo stawia na prostotę, funkcjonalność i energooszczędność. Domy parterowe doskonale wpisują się w te trendy. Przemyślany układ wnętrza, przestronne przeszklenia i możliwość bezpośredniego wyjścia do ogrodu tworzą komfortową przestrzeń do życia.',
    ],
    listTitle: 'W naszych projektach zwracamy uwagę na:',
    list: [
      'nowoczesną bryłę budynku,',
      'funkcjonalne rozmieszczenie pomieszczeń,',
      'estetyczne elewacje,',
      'rozwiązania poprawiające efektywność energetyczną,',
      'trwałość i jakość wykonania.',
    ],
  },
  specialty: {
    title: 'Dachy płaskie – nasza specjalizacja',
    paragraphs: [
      'Jednym z obszarów, w których posiadamy szczególne doświadczenie, są dachy płaskie. To rozwiązanie architektoniczne doskonale komponuje się z nowoczesnymi domami jednorodzinnymi.',
      'Prawidłowo zaprojektowany i wykonany dach płaski zapewnia odpowiednią ochronę budynku, trwałość oraz estetyczny wygląd całej bryły. W S-BUD zwracamy szczególną uwagę na dobór materiałów, izolację termiczną oraz szczelność pokrycia.',
    ],
  },
  services: {
    title: 'Jak przebiega budowa domu z S-BUD?',
    paragraphs: [
      'Każda inwestycja wymaga odpowiedniego przygotowania i koordynacji.',
    ],
    listTitle:
      'Zapewniamy wsparcie na kolejnych etapach realizacji:',
    list: [
      'konsultacje i wybór projektu,',
      'przygotowanie terenu pod budowę,',
      'wykonanie fundamentów,',
      'realizacja konstrukcji budynku,',
      'wykonanie dachu i izolacji,',
      'kolejne prace budowlane i wykończeniowe zgodnie z zakresem umowy.',
    ],
  },
  about: {
    title: 'Dlaczego warto wybrać S-BUD?',
    paragraphs: [
      'Blisko 20 lat doświadczenia w branży budowlanej to wiedza, którą wykorzystujemy podczas realizacji kolejnych inwestycji.',
    ],
    listTitle: 'Stawiamy na:',
    list: [
      'sprawdzone technologie budowlane,',
      'solidne materiały,',
      'rzetelną organizację prac,',
      'indywidualne podejście do inwestora,',
      'przejrzyste zasady współpracy.',
    ],
  },
  contact: {
    title: 'Budowa domu w Jastrzębiu-Zdroju? Postaw na doświadczenie S-BUD',
    text: 'Jeżeli planujesz budowę domu jednorodzinnego lub nowoczesnego domu parterowego, zapraszamy do kontaktu. Poznaj możliwości współpracy z S-BUD i powierz swoją inwestycję firmie z doświadczeniem w realizacji nowoczesnego budownictwa.',
  },
}

const rybnik: CityContent = {
  heading: 'Firma budowlana Rybnik – domy parterowe na lata',
  intro: [
    'Planujesz dom, w którym wszystko jest pod ręką, a z salonu wychodzi się prosto do ogrodu? S-BUD buduje nowoczesne domy jednorodzinne w Rybniku i okolicach. Najchętniej stawiamy domy parterowe: proste w bryle i wygodne na co dzień.',
    'W branży budowlanej działamy od blisko 20 lat i pracujemy dla klientów indywidualnych. Wspieramy inwestora od wyboru projektu, przez fundamenty i konstrukcję, aż po prace wykończeniowe.',
  ],
  about: {
    title: 'Dlaczego inwestorzy z Rybnika mogą nam zaufać?',
    paragraphs: [
      'Dobrze zbudowany dom to efekt planowania, a nie przypadku. Dlatego przed rozpoczęciem prac ustalamy z inwestorem ich zakres, a potem pilnujemy kolejności i jakości robót.',
    ],
    listTitle: 'Co zyskujesz, budując z S-BUD:',
    list: [
      'blisko 20 lat praktyki w budownictwie,',
      'jasno określony zakres prac,',
      'materiały i technologie, które znamy i sprawdziliśmy,',
      'rozwiązania dobrane do Twojej działki i potrzeb.',
    ],
  },
  specialty: {
    title: 'Płaski dach i prosta bryła',
    paragraphs: [
      'Nowoczesny dom parterowy dobrze wygląda z płaskim dachem, a my mamy w takich dachach szczególne doświadczenie. Dbamy o ich szczelność i ocieplenie, bo od tego zależy trwałość całego budynku.',
    ],
  },
  benefits: {
    title: 'Domy parterowe Rybnik – wygoda bez schodów',
    paragraphs: [
      'Na jednym poziomie łatwiej się żyje, i z małymi dziećmi, i na emeryturze. Parter pozwala też swobodnie połączyć kuchnię, jadalnię i salon, a sypialnie odsunąć w cichszą część domu.',
    ],
    listTitle: 'Na co stawiamy w projektach:',
    list: [
      'czytelny podział na część wspólną i prywatną,',
      'duże okna i jasne wnętrza,',
      'wygodne wyjście na taras i do ogrodu,',
      'dobrą izolację, która ogranicza straty ciepła,',
      'elewacje, które nie wychodzą z mody.',
    ],
  },
  services: {
    title: 'Budowa domu w Rybniku krok po kroku',
    paragraphs: [
      'Budowa składa się z wielu etapów, a każdy z nich zależy od poprzedniego. Koordynujemy prace tak, żeby jeden etap płynnie przechodził w drugi.',
    ],
    listTitle: 'W czym możemy Ci pomóc:',
    list: [
      'wybór projektu dopasowanego do działki,',
      'przygotowanie terenu i roboty ziemne,',
      'fundamenty,',
      'ściany i konstrukcja budynku,',
      'dach wraz z izolacją,',
      'instalacje i wykończenie w ustalonym zakresie.',
    ],
  },
  contact: {
    title: 'Chcesz zbudować dom w Rybniku?',
    text: 'Zadzwoń albo napisz do S-BUD. Opowiedz nam o swojej działce i o domu, jaki sobie wyobrażasz, a my podpowiemy, od czego zacząć.',
  },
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
    content: wodzislaw,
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
    content: zory,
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
    content: jastrzebie,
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
    content: rybnik,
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
