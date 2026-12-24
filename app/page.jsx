import VideoIntro from '@/components/VideoIntro/VideoIntro'
import PortfolioSections from '@/components/PortfolioSections/PortfolioSections'
import ContactSection from '@/components/Contact/ContactSection'
import { profile } from '@/data/profile'

export default function HomePage() {
  const { identity } = profile

  return (
    <main>
      <VideoIntro
        videoSrc={identity.videoSrc}
        posterSrc={identity.posterSrc}
        firstName={identity.firstName}
        lastName={identity.lastName}
        role={identity.heroLine}
        resumePath={identity.resumePath}
        resumeFileName={identity.resumeFileName}
        nextSectionId="work"
      />

      <PortfolioSections />

      <ContactSection />
    </main>
  )
}
