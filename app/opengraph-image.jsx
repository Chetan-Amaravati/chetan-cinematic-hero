import { ImageResponse } from 'next/og'
import { profile } from '@/data/profile'

export const alt = `${profile.identity.name} — ${profile.identity.role}`
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#10151F',
          color: '#F2EFE9',
          padding: '64px 72px',
          fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontSize: 22,
              color: '#FFB866',
              fontWeight: 700,
            }}
          >
            {profile.identity.role}
          </span>
          <span
            style={{
              fontSize: 18,
              color: '#A9B0BD',
            }}
          >
            github.com/Chetan-Amaravati
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          <div
            style={{
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
            }}
          >
            {profile.identity.name}
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: '#A9B0BD',
              maxWidth: '940px',
            }}
          >
            {profile.identity.heroLine}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '16px',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              padding: '12px 20px',
              borderRadius: '8px',
              backgroundColor: '#1B2434',
              border: '1px solid rgba(124, 178, 240, 0.45)',
              color: '#7CB2F0',
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            Aurum Jewellery Store · Spring Boot + MySQL + Razorpay
          </div>
          <div
            style={{
              display: 'flex',
              padding: '12px 20px',
              borderRadius: '8px',
              backgroundColor: '#1B2434',
              border: '1px solid rgba(255, 184, 102, 0.45)',
              color: '#FFB866',
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            CareerPilot AI · FastAPI + PostgreSQL + Gemini
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
