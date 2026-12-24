import { profile } from '@/data/profile'
import { getSiteUrl } from '@/lib/site-url'

export default function sitemap() {
  const baseUrl = getSiteUrl()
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
