import IntroSequence from '@/components/IntroSequence/IntroSequence'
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
      {/* 1. Short intro animation with Skip button */}
      <IntroSequence />

      {/* 2. Video hero */}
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

      {/* 3. About with 3D hanging lanyard ID card */}
      <AboutSection />

      {/* 4. Journey timeline */}
      <JourneySection />

      {/* 5. Skills + 6. Projects (Aurum & CareerPilot scroll stories + tilt cards) */}
      <PortfolioSections />

      {/* 7. How I build */}
      <HowIBuild />

      {/* 8. Experience, education and achievements */}
      <ExperienceSection />

      {/* 9. Contact with photo card, form and QR vCard */}
      <ContactSection qrDataUrl={qrDataUrl} vcardString={vcardString} />
    </main>
  )
}
