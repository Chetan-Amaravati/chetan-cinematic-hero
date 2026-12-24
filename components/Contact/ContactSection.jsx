'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '@/data/profile'
import { GitHubIcon, LinkedInIcon } from '@/components/SocialIcons'
import styles from './ContactSection.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function ContactSection({ qrDataUrl = '', vcardString = '' }) {
  const sectionRef = useRef(null)
  const { name, role, photo, photoAlt, email, linkedin, github } =
    profile.identity

  const [senderName, setSenderName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed
  const [errorDetail, setErrorDetail] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const root = sectionRef.current
    if (!root) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-contact-reveal]',
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 80%',
            once: true,
          },
        }
      )
    }, root)

    return () => ctx.revert()
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const handleDownloadVCard = () => {
    if (!vcardString) return
    const blob = new Blob([vcardString], { type: 'text/vcard;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'Chetan_Amaravati.vcf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrorDetail('')

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY
    if (!accessKey) {
      setStatus('failed')
      setErrorDetail(
        'Web3Forms key is not configured yet in .env.local. Your message is preserved — you can email me directly using the link below.'
      )
      return
    }

    setStatus('sending')

    try {
      const formData = new FormData(event.currentTarget)
      formData.append('access_key', accessKey)
      formData.append('subject', `Portfolio message from ${senderName.trim()}`)
      formData.append('from_name', senderName.trim())

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()

      if (response.ok && data.success) {
        setStatus('sent')
        setSenderName('')
        setSenderEmail('')
        setMessage('')
      } else {
        setStatus('failed')
        setErrorDetail(
          data.message ||
            'Could not send your message right now. Your message is preserved below.'
        )
      }
    } catch {
      setStatus('failed')
      setErrorDetail(
        'Network error while sending. Your message is preserved — you can use the direct email link below.'
      )
    }
  }

  const mailtoFallbackHref = `mailto:${email}?subject=${encodeURIComponent(
    senderName.trim()
      ? `Portfolio message from ${senderName.trim()}`
      : 'Portfolio inquiry'
  )}&body=${encodeURIComponent(message)}`

  return (
    <section id="contact" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={styles.head} data-contact-reveal="">
          <h2 className={styles.title}>Contact</h2>
          <p className={styles.intro}>
            Open to Java, backend, full-stack, and AI/ML engineering roles.
            Send a message here, email directly, or scan the QR code to save my contact.
          </p>
        </div>

        <div className={styles.grid}>
          <div className={styles.contactCard} data-contact-reveal="">
            <div className={styles.profileRow}>
              <div className={styles.avatarWrap}>
                <Image
                  src={photo}
                  alt={photoAlt}
                  width={841}
                  height={926}
                  sizes="88px"
                  className={styles.avatar}
                />
              </div>
              <div>
                <h3 className={styles.cardName}>{name}</h3>
                <p className={styles.cardRole}>{role}</p>
              </div>
            </div>

            <div className={styles.directList}>
              <div className={styles.emailRow}>
                <a href={`mailto:${email}`} className={styles.directLink}>
                  {email}
                </a>
                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={handleCopyEmail}
                >
                  {copied ? 'Copied' : 'Copy email'}
                </button>
              </div>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>

              <div className={styles.socialRow}>
                <a
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialLink}
                >
                  <GitHubIcon size={16} />
                  <span>GitHub</span>
                </a>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialLink}
                >
                  <LinkedInIcon size={16} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {qrDataUrl ? (
              <div className={styles.qrBlock}>
                <div className={styles.qrFrame}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={qrDataUrl}
                    alt="QR code containing vCard contact details for Chetan N Amaravati"
                    width={132}
                    height={132}
                    className={styles.qrImg}
                  />
                </div>
                <div className={styles.qrCopy}>
                  <p className={styles.qrTitle}>Scan to save contact</p>
                  <p className={styles.qrSub}>
                    Email, GitHub &amp; LinkedIn in vCard format.
                  </p>
                  <button
                    type="button"
                    className={styles.vcfBtn}
                    onClick={handleDownloadVCard}
                  >
                    Save contact (.vcf)
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          <div className={styles.formColumn} data-contact-reveal="">
            <form className={styles.form} onSubmit={handleSubmit}>
              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ display: 'none' }}
              />

              <div className={styles.field}>
                <label htmlFor="contact-name" className={styles.label}>
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name"
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-email" className={styles.label}>
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-message" className={styles.label}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role or project..."
                  className={styles.textarea}
                />
              </div>

              <div className={styles.submitRow}>
                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={status === 'sending'}
                  aria-busy={status === 'sending'}
                >
                  {status === 'sending' ? 'Sending...' : 'Send message'}
                </button>
              </div>

              {status === 'sent' ? (
                <div className={styles.feedbackOk} role="status" aria-live="polite">
                  Message sent. Thanks for reaching out — I&apos;ll reply soon.
                </div>
              ) : null}

              {status === 'failed' ? (
                <div className={styles.feedbackErr} role="alert" aria-live="polite">
                  <p>{errorDetail}</p>
                  <p className={styles.fallbackLinkWrap}>
                    <a href={mailtoFallbackHref} className={styles.fallbackLink}>
                      Send via email ({email})
                    </a>
                  </p>
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
