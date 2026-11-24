import type { Metadata } from 'next'
import ProjectDetail, {
  projectMetadata,
  projectStaticParams,
} from '@/components/ProjectDetail'

// ISR: strona serwowana z cache, cena z Supabase odswiezana co 60 s w tle
export const revalidate = 60

export function generateStaticParams() {
  return projectStaticParams(true)
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  return projectMetadata(slug, true)
}

// Cala tresc strony: components/ProjectDetail.tsx
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  return <ProjectDetail slug={slug} hasGarage={true} />
}
