import Image from 'next/image'

type PageHeroProps = {
  src: string
  width: number
  height: number
  alt: string
  /** Wysokość nagłówka na komputerze, np. 'md:h-96' */
  heightClass: string
  /** Przyciemnienie zdjęcia na komputerze, np. 'md:bg-black/40' */
  overlayClass: string
  /** Kadr na telefonie: ucina dół i odrobinę boków, żeby dom był większy, a podjazd mniejszy */
  cropDriveway?: boolean
  children: React.ReactNode
}

// Nagłówek podstrony ze zdjęciem.
// Telefon: zdjęcie w całości pod navbarem, a tekst pod nim na rozmytym tle z tego samego zdjęcia.
// Komputer: zdjęcie na całą szerokość z tekstem na środku.
export default function PageHero({
  src,
  width,
  height,
  alt,
  heightClass,
  overlayClass,
  cropDriveway = false,
  children,
}: PageHeroProps) {
  return (
    <div className={`relative w-full overflow-hidden pt-24 md:pt-0 ${heightClass}`}>
      <div
        className={`relative overflow-hidden md:absolute md:inset-0 md:aspect-auto ${
          cropDriveway ? 'aspect-[15/7]' : ''
        }`}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="100vw"
          className={`h-auto md:static md:w-full md:h-full md:object-cover md:object-center ${
            cropDriveway ? 'absolute top-0 -left-[6.5%] w-[111%] max-w-none' : 'w-full'
          }`}
          priority
        />
      </div>
      <div className={`hidden md:block absolute inset-0 ${overlayClass}`} />

      <div className="relative overflow-hidden md:static">
        <Image
          src={src}
          alt=""
          aria-hidden="true"
          fill
          sizes="64px"
          className="object-cover object-bottom scale-125 blur-xl md:hidden"
        />
        <div className="absolute inset-0 bg-black/55 md:hidden" />
        <div className="relative flex flex-col items-center justify-center px-4 py-7 text-center md:absolute md:inset-0 md:py-0">
          {children}
        </div>
      </div>
    </div>
  )
}
