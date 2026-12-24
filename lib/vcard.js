import QRCode from 'qrcode'
import { profile } from '@/data/profile'

export function buildVCardString() {
  const { name, role, phone, email, github, linkedin } = profile.identity
  const cleanPhone = phone.replace(/\s+/g, '')

  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${name}`,
    'N:Amaravati;Chetan;N;;',
    `TITLE:${role}`,
    `TEL;TYPE=CELL:${cleanPhone}`,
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
