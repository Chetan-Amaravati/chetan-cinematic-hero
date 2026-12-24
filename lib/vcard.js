import QRCode from 'qrcode'
import { profile } from '@/data/profile'

export function buildVCardString() {
  const { name, role, email, github, linkedin } = profile.identity

  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${name}`,
    'N:Amaravati;Chetan;N;;',
    `TITLE:${role}`,
    `EMAIL;TYPE=INTERNET:${email}`,
    `URL:${github}`,
    `NOTE:LinkedIn: ${linkedin}`,
    'END:VCARD',
  ].join('\r\n')
}

export async function generateContactQrDataUrl() {
  const vcard = buildVCardString()
  return QRCode.toDataURL(vcard, {
    errorCorrectionLevel: 'M',
    margin: 2,
    width: 192,
    color: {
      dark: '#10151F',
      light: '#FFFFFF',
    },
  })
}
