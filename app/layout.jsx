import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/ThemeProvider'
import AmbientBackground from '@/components/AmbientBackground/AmbientBackground'
import Header from '@/components/Header/Header'
import ScrollProgressBar from '@/components/ScrollChrome/ScrollProgressBar'
import BackToTop from '@/components/ScrollChrome/BackToTop'
import CommandPalette from '@/components/CommandPalette/CommandPalette'
import Footer from '@/components/Footer/Footer'
import { profile } from '@/data/profile'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-display',
})

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
})

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
).replace(/\/$/, '')

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('portfolio-theme');
    var theme = saved === 'day' || saved === 'night' ? saved : 'night';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'night');
  }
})();
`

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.identity.name,
  jobTitle: profile.identity.role,
  description: profile.identity.summary,
  image: `${siteUrl}${profile.identity.photo}`,
  url: siteUrl,
  email: `mailto:${profile.identity.email}`,
  telephone: profile.identity.phone,
  sameAs: [profile.identity.github, profile.identity.linkedin],
  worksFor: {
    '@type': 'Organization',
    name: profile.experience[0].company,
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: profile.education[0].institution,
  },
  knowsAbout: profile.skillGroups.flatMap((group) => group.items),
}

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.identity.name} — ${profile.identity.role}`,
    template: `%s | ${profile.identity.name}`,
  },
  description: profile.identity.summary,
  keywords: [
    'Chetan N Amaravati',
    'Java Full Stack Developer',
    'Spring Boot',
    'FastAPI',
    'React',
    'MySQL',
    'PostgreSQL',
    'AI/ML Engineering',
  ],
  authors: [{ name: profile.identity.name, url: profile.identity.github }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: profile.identity.name,
    title: `${profile.identity.name} — ${profile.identity.role}`,
    description: profile.identity.summary,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.identity.name} — ${profile.identity.role}`,
    description: profile.identity.summary,
  },
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="night"
      suppressHydrationWarning
      className={`${bricolage.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href={profile.identity.posterSrc}
          fetchPriority="high"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <ThemeProvider>
          <AmbientBackground />
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Header />
          <ScrollProgressBar />
          <CommandPalette />
          <div id="main-content">{children}</div>
          <BackToTop />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
