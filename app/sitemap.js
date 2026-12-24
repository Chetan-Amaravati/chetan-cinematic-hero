import { profile } from '@/data/profile'

export default function sitemap() {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  ).replace(/\/$/, '')
  const now = new Date()

  const caseStudyEntries = Object.keys(profile.caseStudies).map((slug) => ({
    url: `${baseUrl}/work/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...caseStudyEntries,
  ]
}
