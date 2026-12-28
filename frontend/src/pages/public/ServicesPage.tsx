import { useEffect, useRef } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useSite } from '../../hooks/useSite'
import Header from '../../components/site/Header'
import { SiteFooter } from '../../components/site/Sections'
import WhatsAppFloat from '../../components/site/WhatsAppFloat'
import Icon from '../../components/common/Icon'
import { mediaUrl } from '../../lib/media'
import { chipClass, groupServices } from '../../lib/services'

const center = { padding: '140px 24px', textAlign: 'center' as const, color: '#5f7087' }

export default function ServicesPage() {
  const { data, isLoading, isError } = useSite()
  const { slug } = useParams()
  const navigate = useNavigate()
  const firstRender = useRef(true)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (!data) return
    const brand = data.settings['brand.name'] || 'PT. Magali Jaya Abadi'
    const service = data.services.find((item) => item.slug === slug) || data.services[0]
    document.title = service ? `${service.title} | Layanan ${brand}` : `Layanan Kami | ${brand}`

    const desc = service?.summary || data.settings['services.lead']
    if (!desc) return
    let tag = document.querySelector('meta[name="description"]')
    if (!tag) {
      tag = document.createElement('meta')
      tag.setAttribute('name', 'description')
      document.head.appendChild(tag)
    }
    tag.setAttribute('content', desc)
  }, [data, slug])

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const el = document.getElementById('svcp-detail')
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - 92
    window.scrollTo({ top, behavior: 'smooth' })
  }, [slug])

  if (isLoading) return <div style={center}>Memuat…</div>
  if (isError || !data) return <div style={center}>Gagal memuat data situs.</div>

  const s = data.settings
  const services = data.services
  const grouped = groupServices(services)
  const ordered = grouped.flatMap(([, items]) => items)

  if (ordered.length === 0) {
    return (
      <>
        <Header settings={s} services={services} industries={data.industries} />
        <main id="top" style={center}>
          Belum ada layanan yang tersedia.
        </main>
        <SiteFooter settings={s} footerLinks={data.footer_links} />
      </>
    )
  }

  const active = ordered.find((item) => item.slug === slug) || ordered[0]
  const currentIndex = ordered.findIndex((item) => item.id === active.id)
  const prev = ordered[(currentIndex - 1 + ordered.length) % ordered.length]
  const next = ordered[(currentIndex + 1) % ordered.length]
  const subServices = active.sub_services ?? []
  const whatsapp = s['contact.whatsapp_number'] || ''
  const waText = encodeURIComponent(
    `Halo PT. Magali Jaya Abadi,\n\nSaya tertarik dengan layanan *${active.title}*.\nMohon informasi penawaran dan jadwal survei lokasi. Terima kasih.`,
  )
  const waHref = `https://wa.me/${whatsapp}?text=${waText}`

  return (
    <>
      <Header settings={s} services={services} industries={data.industries} />
      <main id="top" className="svcp-page">
        <section className="svcp-hero">
          <div className="hero-deco" aria-hidden="true">
            <span className="deco-chevron deco-tl" />
            <span className="deco-chevron deco-br" />
            <span className="deco-grid" />
            <span className="deco-beam" />
            <span className="deco-dots" />
          </div>
          <div className="container svcp-hero-inner">
            <nav className="sp-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Beranda</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Layanan Kami</span>
            </nav>
            <div className="eyebrow on-dark">{s['services.eyebrow'] || 'Layanan Kami'}</div>
            <h1>{s['services.title'] || 'Layanan Kami'}</h1>
            <p className="lead on-dark">{s['services.lead']}</p>
            <div className="svcp-hero-meta">
              {grouped.map(([category, items]) => (
                <span className="svcp-hero-chip" key={category}>
                  {category} <b>{items.length}</b>
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="section light-pearl">
          <div className="container">
            <div className="svcp-layout">
              <aside className="svcp-nav" aria-label="Navigasi layanan">
                <div className="svcp-nav-head">
                  <span className="ic-wrap">
                    <Icon name="i-file" />
                  </span>
                  <div>
                    <b>Pilih Layanan</b>
                    <small>{services.length} layanan tersedia</small>
                  </div>
                </div>
                {grouped.map(([category, items]) => (
                  <div className="svcp-nav-group" key={category}>
                    <div className="svcp-nav-title">{category}</div>
                    <div className="svcp-nav-list">
                      {items.map((service) => {
                        const isActive = service.id === active.id
                        return (
                          <Link
                            key={service.id}
                            to={`/layanan/${service.slug}`}
                            className={`svcp-nav-link${isActive ? ' active' : ''}`}
                            aria-current={isActive ? 'page' : undefined}
                          >
                            <span className="svcp-nav-ic">
                              <Icon name={service.icon || 'i-check'} />
                            </span>
                            <span className="svcp-nav-txt">
                              <b>{service.title}</b>
                              {service.tag_label && <small>{service.tag_label}</small>}
                            </span>
                            <Icon name="i-arrow" className="ic svcp-nav-arrow" />
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </aside>

              <div className="svcp-detail" id="svcp-detail">
                <div className="svcp-mobile-picker">
                  <label htmlFor="svcpServiceSelect">Pilih layanan lain</label>
                  <div className="svcp-mobile-select-wrap">
                    <select
                      id="svcpServiceSelect"
                      value={active.slug}
                      onChange={(e) => navigate(`/layanan/${e.target.value}`)}
                    >
                      {grouped.map(([category, items]) => (
                        <optgroup key={category} label={category}>
                          {items.map((service) => (
                            <option key={service.id} value={service.slug}>
                              {service.title}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    <Icon name="i-arrow" className="ic svcp-select-ic" />
                  </div>
                </div>

                <article className="svcp-card">
                  <div className="svcp-top">
                    <div className="svcp-media">
                      <img src={mediaUrl(active.image_path)} alt={active.title} />
                      <div className="svcp-media-tags">
                        {active.category && <span className="svcp-pill">{active.category}</span>}
                        {active.tag_label && (
                          <span className="svcp-pill light">
                            <Icon name={active.icon || 'i-check'} /> {active.tag_label}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="svcp-head">
                      <div className="eyebrow">{active.category || 'Layanan Utama'}</div>
                      <h2>{active.title}</h2>
                      {active.summary && <p className="svcp-summary">{active.summary}</p>}
                      {!!active.chips?.length && (
                        <div className="svcp-chips">
                          {active.chips.map((chip, i) => (
                            <span key={i} className={chipClass(chip, i)}>
                              {chip}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="svcp-body">
                    {active.description && (
                      <div className="svcp-section">
                        <h3>
                          <Icon name="i-file" /> Tentang Layanan
                        </h3>
                        <p className="svcp-desc">{active.description}</p>
                      </div>
                    )}

                    {subServices.length > 0 && (
                      <div className="svcp-section svcp-subsection">
                        <h3>
                          <Icon name="i-box" /> Sub Layanan {active.title}
                          <span className="svcp-subcount">{subServices.length} layanan</span>
                        </h3>
                        <div className="svcp-sub-grid">
                          {subServices.map((sub) => {
                            const subImage = sub.image_path || active.image_path
                            return (
                              <article className="svcp-sub-card" key={sub.id}>
                                <div className="svcp-sub-media">
                                  {subImage ? (
                                    <img loading="lazy" src={mediaUrl(subImage)} alt={sub.title} />
                                  ) : (
                                    <span className="svcp-sub-placeholder">
                                      <Icon name={active.icon || 'i-box'} />
                                    </span>
                                  )}
                                </div>
                                <div className="svcp-sub-body">
                                  <h4>{sub.title}</h4>
                                  {sub.summary && <p className="svcp-sub-summary">{sub.summary}</p>}
                                  {sub.description && <p className="svcp-sub-desc">{sub.description}</p>}
                                </div>
                              </article>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    {!!active.benefits?.length && (
                      <div className="svcp-section">
                        <h3>
                          <Icon name="i-check" /> Keunggulan &amp; Nilai Tambah
                        </h3>
                        <ul className="svcp-benefits">
                          {active.benefits.map((benefit, i) => (
                            <li key={i}>
                              <Icon name="i-check" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {!!active.sectors?.length && (
                      <div className="svcp-section">
                        <h3>
                          <Icon name="i-target" /> Cakupan Sektor &amp; Fasilitas
                        </h3>
                        <div className="svcp-sectors">
                          {active.sectors.map((sector, i) => (
                            <span className="svcp-sector" key={i}>
                              {sector}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="svcp-cta">
                      <div>
                        <h3>Tertarik dengan layanan {active.title}?</h3>
                        <p>
                          Konsultasikan kebutuhan fasilitas Anda dan jadwalkan survei lokasi bersama tim PT. Magali Jaya
                          Abadi.
                        </p>
                      </div>
                      <div className="svcp-cta-actions">
                        <a className="btn" href={waHref} target="_blank" rel="noopener noreferrer">
                          <Icon name="i-phone" /> Konsultasi via WhatsApp
                        </a>
                        <Link className="btn outline-navy" to="/#kontak">
                          <Icon name="i-mail" /> Hubungi Kami
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>

                {ordered.length > 1 && (
                  <div className="svcp-pager">
                    <Link className="svcp-pager-link" to={`/layanan/${prev.slug}`}>
                      <small>← Layanan Sebelumnya</small>
                      <b>{prev.title}</b>
                    </Link>
                    <Link className="svcp-pager-link next" to={`/layanan/${next.slug}`}>
                      <small>Layanan Berikutnya →</small>
                      <b>{next.title}</b>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter settings={s} footerLinks={data.footer_links} />
      <WhatsAppFloat settings={s} services={services} />
    </>
  )
}
