import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { profile } from '@/data/profile'

export const alt = `${profile.identity.name} — ${profile.identity.role}`
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function OpenGraphImage() {
  const photoBuffer = await readFile(
    join(process.cwd(), 'public', 'images', 'chetan.jpeg')
  )
  const photoDataUrl = `data:image/jpeg;base64,${photoBuffer.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background:
            'linear-gradient(145deg, #0D1320 0%, #10151F 55%, #162234 100%)',
          color: '#F2EFE9',
          padding: '56px 64px',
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
              color: '#B0B8C7',
            }}
          >
            github.com/Chetan-Amaravati
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '44px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
              maxWidth: '720px',
            }}
          >
            <div
              style={{
                fontSize: 66,
                fontWeight: 800,
                lineHeight: 1.02,
                letterSpacing: '-0.03em',
              }}
            >
              {profile.identity.name}
            </div>
            <div
              style={{
                fontSize: 25,
                lineHeight: 1.42,
                color: '#B0B8C7',
              }}
            >
              {profile.identity.heroLine}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              width: '240px',
              height: '264px',
              borderRadius: '18px',
              overflow: 'hidden',
              border: '2px solid rgba(255, 184, 102, 0.55)',
              backgroundColor: '#1B2434',
              flexShrink: 0,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoDataUrl}
              alt={profile.identity.name}
              width={240}
              height={264}
              style={{
                width: '240px',
                height: '264px',
                objectFit: 'cover',
                objectPosition: '50% 18%',
              }}
            />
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
              fontSize: 19,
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
              border: '1px solid rgba(56, 212, 184, 0.45)',
              color: '#38D4B8',
              fontSize: 19,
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
