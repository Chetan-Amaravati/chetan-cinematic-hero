import VideoIntro from '@/components/VideoIntro/VideoIntro'
import AboutSection from '@/components/AboutSection/AboutSection'
import JourneySection from '@/components/JourneySection/JourneySection'
import PortfolioSections from '@/components/PortfolioSections/PortfolioSections'
import HowIBuild from '@/components/HowIBuild/HowIBuild'
import ExperienceSection from '@/components/ExperienceSection/ExperienceSection'
import ContactSection from '@/components/Contact/ContactSection'
import { profile } from '@/data/profile'
import { buildVCardString, generateContactQrDataUrl } from '@/lib/vcard'

export default async function HomePage() {
  const { identity } = profile
  const [qrDataUrl, vcardString] = await Promise.all([
    generateContactQrDataUrl(),
    Promise.resolve(buildVCardString()),
  ])

  return (
    <main>
      {/* 1. Video hero (plays once with audio per visit/refresh) */}
      <VideoIntro
        videoSrc={identity.videoSrc}
        posterSrc={identity.posterSrc}
        firstName={identity.firstName}
        lastName={identity.lastName}
        role={identity.heroLine}
        resumePath={identity.resumePath}
        resumeFileName={identity.resumeFileName}
        nextSectionId="about"
      />

      {/* 2. About with 3D hanging lanyard ID card */}
      <AboutSection />

      {/* 3. Journey timeline */}
      <JourneySection />

      {/* 4. Skills + 5. Projects (Aurum & CareerPilot scroll stories + tilt cards) */}
      <PortfolioSections />

      {/* 6. How I build */}
      <HowIBuild />

      {/* 7. Experience, education and achievements */}
      <ExperienceSection />

      {/* 8. Contact with photo card, form and QR vCard */}
      <ContactSection qrDataUrl={qrDataUrl} vcardString={vcardString} />
    </main>
  )
}
