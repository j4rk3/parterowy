import CityPage, { cityMetadata, getCity } from '@/components/CityPage'

const city = getCity('dom-parterowy-wodzislaw-slaski')

export const metadata = cityMetadata(city)

// Cała treść strony: components/CityPage.tsx
export default function Page() {
  return <CityPage city={city} />
}
