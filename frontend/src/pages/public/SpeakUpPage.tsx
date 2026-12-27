import { Fragment, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useSite } from '../../hooks/useSite'
import Header from '../../components/site/Header'
import { SiteFooter } from '../../components/site/Sections'
import SpeakUpModal from '../../components/site/SpeakUpModal'
import Icon from '../../components/common/Icon'

function RichText({ text }: { text?: string | null }) {
  if (!text || !text.trim()) return null

  const blocks = text.trim().split(/\n\s*\n/)

  return (
    <div className="sp-rich">
      {blocks.map((block, i) => {
        const lines = block
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean)

        if (lines.length > 0 && lines.every((line) => /^[-•*]\s+/.test(line))) {
          return (
            <ul key={i}>
              {lines.map((line, j) => (
                <li key={j}>{line.replace(/^[-•*]\s+/, '')}</li>
              ))}
            </ul>
          )
        }

        return (
          <p key={i}>
            {lines.map((line, j) => (
              <span key={j}>
                {j > 0 && <br />}
                {line}
              </span>
            ))}
          </p>
        )
      })}
    </div>
  )
}

function parseLinks(raw?: string | null) {
  if (!raw) return []
  return raw
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [label, ...rest] = line.split('|')
      return { label: (label || '').trim(), href: rest.join('|').trim() || '#' }
    })
    .filter((link) => link.label)
}

const center = { padding: '140px 24px', textAlign: 'center' as const, color: '#5f7087' }

const DEFAULT_SECTIONS = ['hero', 'code', 'policy', 'system', 'guide', 'cta']

export default function SpeakUpPage() {
  const { data, isLoading, isError } = useSite()
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    if (!data) return
    if (window.location.hash) {
      const id = decodeURIComponent(window.location.hash.slice(1))
      const timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ block: 'start' })
      }, 80)
      return () => window.clearTimeout(timer)
    }
    window.scrollTo(0, 0)
  }, [data])

  useEffect(() => {
    if (!data) return
    const s = data.settings
    const title = s['speakup.hero_title'] || 'Perilaku Bisnis yang Bertanggung Jawab & Speak Up'
    document.title = `${title} | ${s['brand.name'] || 'PT. Magali Jaya Abadi'}`
    let tag = document.querySelector('meta[name="description"]')
    if (!tag) {
      tag = document.createElement('meta')
      tag.setAttribute('name', 'description')
      document.head.appendChild(tag)
    }
    if (s['speakup.hero_lead']) tag.setAttribute('content', s['speakup.hero_lead'])
  }, [data])

  if (isLoading) return <div style={center}>Memuat…</div>
  if (isError || !data) return <div style={center}>Gagal memuat data situs.</div>

  const s = data.settings
  const reportLabel = s['speakup.report_label'] || 'Sampaikan pengaduan'
  const codeLinks = parseLinks(s['speakup.code_links'])
  const guideItems = data.speakup_sections || []
  const openModal = () => setModalOpen(true)
  const order = data.page_sections?.speakup ?? DEFAULT_SECTIONS

  const blocks: Record<string, ReactNode> = {
    hero: (
      <section className="sp-hero">
        <div className="hero-deco" aria-hidden="true">
          <span className="deco-chevron deco-tl" />
          <span className="deco-chevron deco-br" />
          <span className="deco-grid" />
          <span className="deco-beam" />
          <span className="deco-dots" />
        </div>
        <div className="container sp-hero-inner">
          <nav className="sp-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <Link to="/#tentang">Tentang Kami</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Speak Up</span>
          </nav>

          <div className="sp-hero-grid">
            <div>
              <div className="eyebrow on-dark">{s['speakup.hero_eyebrow'] || 'Tentang Kami'}</div>
              <h1>{s['speakup.hero_title'] || 'Perilaku Bisnis yang Bertanggung Jawab & Speak Up'}</h1>
              <p className="lead on-dark">{s['speakup.hero_lead']}</p>
              <div className="hero-actions">
                <button className="btn sp-btn-pill" type="button" onClick={openModal}>
                  <Icon name="i-shield" /> {reportLabel}
                </button>
                <a className="btn outline-light sp-btn-pill" href={s['speakup.hero_code_href'] || '#kode-etik'}>
                  <Icon name="i-file" /> {s['speakup.hero_code_label'] || 'Kode Etik MJA'}
                </a>
              </div>
            </div>

            <aside className="sp-trust" aria-label="Komitmen Speak Up">
              <div className="sp-trust-badge">
                <Icon name="i-shield" />
              </div>
              <h2>Aman, Rahasia &amp; Terlindungi</h2>
              <p>
                Kami berkomitmen menindaklanjuti setiap laporan dengan iktikad baik tanpa pembalasan terhadap
                pelapor.
              </p>
              <ul>
                <li>
                  <span>
                    <Icon name="i-shield" />
                  </span>
                  <div>
                    <b>Aman &amp; Rahasia</b>
                    <small>Identitas pelapor dilindungi</small>
                  </div>
                </li>
                <li>
                  <span>
                    <Icon name="i-clock" />
                  </span>
                  <div>
                    <b>Dapat Diakses 24/7</b>
                    <small>Laporkan kapan saja</small>
                  </div>
                </li>
                <li>
                  <span>
                    <Icon name="i-check" />
                  </span>
                  <div>
                    <b>Tanpa Pembalasan</b>
                    <small>Perlindungan bagi pelapor</small>
                  </div>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>
    ),

    code: (
      <section id="kode-etik" className="section light-pure">
        <div className="container sp-two-col">
          <div>
            <div className="eyebrow">Kode Etik</div>
            <h2>{s['speakup.code_title'] || 'Kode Etik MJA'}</h2>
            <RichText text={s['speakup.code_body']} />
          </div>

          <div className="sp-side-card">
            <div className="sp-side-card-head">
              <span className="sp-card-ic">
                <Icon name="i-shield" />
              </span>
              <div>
                <b>Komitmen Tata Kelola</b>
                <small>Pedoman &amp; kebijakan perusahaan</small>
              </div>
            </div>
            <div className="sp-code-links">
              {codeLinks.map((link) => (
                <a
                  key={link.label + link.href}
                  className="sp-code-link"
                  href={link.href}
                  {...(/^https?:\/\//.test(link.href)
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  <span className="ic-wrap">
                    <Icon name="i-file" />
                  </span>
                  <span>{link.label}</span>
                  <Icon name="i-arrow" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    ),

    policy: (
      <section id="kebijakan" className="section light-pearl">
        <div className="container sp-two-col">
          <div>
            <div className="eyebrow">Kebijakan Speak Up</div>
            <h2>{s['speakup.policy_title'] || 'Kebijakan Speak Up'}</h2>
            <RichText text={s['speakup.policy_body']} />
          </div>

          <aside className="sp-policy-card">
            <div className="sp-policy-ic">
              <Icon name="i-shield" />
            </div>
            <h3>{s['speakup.policy_highlight_title'] || 'Integritas bisnis tidak bisa ditawar'}</h3>
            <p>{s['speakup.policy_highlight_text']}</p>
            <button className="btn" type="button" onClick={openModal}>
              <Icon name="i-shield" /> {reportLabel}
            </button>
          </aside>
        </div>
      </section>
    ),

    system: (
      <section id="sistem" className="section dark-sec">
        <div className="container">
          <div className="sec-head center">
            <div className="eyebrow on-dark">Saluran Pelaporan</div>
            <h2>{s['speakup.system_title'] || 'Sistem Speak Up'}</h2>
            <p className="lead on-dark">{s['speakup.system_lead']}</p>
          </div>

          <div className="sp-channel-grid">
            <article className="sp-channel sp-channel-primary">
              <div className="sp-channel-head">
                <span className="sp-card-ic">
                  <Icon name="i-file" />
                </span>
                <h3>{s['speakup.online_title'] || 'Sistem pelaporan online'}</h3>
              </div>
              <RichText text={s['speakup.online_body']} />
              <button className="btn sp-channel-btn" type="button" onClick={openModal}>
                <Icon name="i-shield" /> {reportLabel}
              </button>
            </article>

            <article className="sp-channel">
              <div className="sp-channel-head">
                <span className="sp-card-ic">
                  <Icon name="i-phone" />
                </span>
                <h3>{s['speakup.hotline_title'] || 'Hotline yang dikelola oleh staf'}</h3>
              </div>
              <RichText text={s['speakup.hotline_body']} />
              <div className="sp-channel-contact">
                {s['contact.phone_head_display'] && (
                  <a href={s['contact.phone_head_href'] || '#'}>
                    <Icon name="i-phone" /> {s['contact.phone_head_display']}
                  </a>
                )}
                {s['contact.whatsapp_display'] && s['contact.whatsapp_number'] && (
                  <a
                    href={`https://wa.me/${s['contact.whatsapp_number']}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="i-phone" /> WhatsApp {s['contact.whatsapp_display']}
                  </a>
                )}
              </div>
            </article>

            <article className="sp-channel">
              <div className="sp-channel-head">
                <span className="sp-card-ic">
                  <Icon name="i-mail" />
                </span>
                <h3>{s['speakup.email_title'] || 'E-mail'}</h3>
              </div>
              <RichText text={s['speakup.email_body']} />
              {s['contact.email'] && (
                <div className="sp-channel-contact">
                  <a href={`mailto:${s['contact.email']}`}>
                    <Icon name="i-mail" /> {s['contact.email']}
                  </a>
                </div>
              )}
            </article>

            <article className="sp-channel">
              <div className="sp-channel-head">
                <span className="sp-card-ic">
                  <Icon name="i-building" />
                </span>
                <h3>{s['speakup.postal_title'] || 'Alamat pos'}</h3>
              </div>
              <RichText text={s['speakup.postal_body']} />
              {s['speakup.postal_address'] && <address className="sp-address">{s['speakup.postal_address']}</address>}
            </article>
          </div>

          <p className="sp-system-note">
            <Icon name="i-shield" />
            <span>
              Semua komunikasi ditangani secara rahasia. Anda dapat melapor secara anonim tanpa mencantumkan data
              pribadi.
            </span>
          </p>
        </div>
      </section>
    ),

    guide: (
      <section id="panduan" className="section light-pearl">
        <div className="container">
          <div className="sec-head center">
            <div className="eyebrow">Panduan &amp; Proses</div>
            <h2>{s['speakup.guide_title'] || 'Panduan & Proses Speak Up'}</h2>
            <p className="lead">{s['speakup.guide_lead']}</p>
          </div>

          <div className="faq sp-guide">
            {guideItems.map((item, i) => (
              <details key={item.id} open={i === 0}>
                <summary>
                  <span className="sp-guide-title">
                    <span className="sp-guide-ic">
                      <Icon name={item.icon || 'i-file'} />
                    </span>
                    {item.title}
                  </span>
                </summary>
                <RichText text={item.body} />
              </details>
            ))}
          </div>
        </div>
      </section>
    ),

    cta: (
      <section className="section light-pure" style={{ paddingBottom: 'clamp(36px,5vw,56px)' }}>
        <div className="container">
          <div className="cta">
            <h2>{s['speakup.cta_title'] || 'Melihat pelanggaran? Mari bertindak dengan integritas.'}</h2>
            <p>{s['speakup.cta_text']}</p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn" type="button" onClick={openModal}>
                <Icon name="i-shield" /> {reportLabel}
              </button>
              <a className="btn ghost" href={s['speakup.cta_outline_href'] || '/#kontak'}>
                <Icon name="i-phone" /> {s['speakup.cta_outline_label'] || 'Hubungi Kami'}
              </a>
            </div>
          </div>
        </div>
      </section>
    ),
  }

  return (
    <>
      <Header settings={s} services={data.services} industries={data.industries} />
      <main id="top" className="sp-page">
        {order.map((key) => {
          const block = blocks[key]
          return block ? <Fragment key={key}>{block}</Fragment> : null
        })}
      </main>

      <SiteFooter settings={s} footerLinks={data.footer_links} />

      {modalOpen && <SpeakUpModal settings={s} onClose={() => setModalOpen(false)} />}
    </>
  )
}
