import { Bricolage_Grotesque, Manrope, Space_Mono } from 'next/font/google'

// Display face — the huge stacked name
const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-display',
})

// Body face — role / subtitle copy
const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-body',
})

// Utility / mono face — eyebrow tagline, HUD labels, scroll cue
const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
})

export const metadata = {
  title: 'Chetan Amaravati',
  description: 'Full Stack Developer — Java · AI / ML',
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${manrope.variable} ${spaceMono.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
