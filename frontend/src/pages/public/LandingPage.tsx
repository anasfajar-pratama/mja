import { Fragment, useEffect } from 'react'
import type { ReactNode } from 'react'
import { useSite } from '../../hooks/useSite'
import Header from '../../components/site/Header'
import HeroSlider from '../../components/site/HeroSlider'
import Services from '../../components/site/Services'
import Gallery from '../../components/site/Gallery'
import WhatsAppFloat from '../../components/site/WhatsAppFloat'
import {
  About,
  Approach,
  Contact,
  CtaBanner,
  Customers,
  Faq,
  ImpactStats,
  Industries,
  Insights,
  Legalities,
  SiteFooter,
  Solutions,
  Strategic,
  Testimonials,
} from '../../components/site/Sections'

const center = { padding: '140px 24px', textAlign: 'center' as const, color: '#5f7087' }

const DEFAULT_SECTIONS = [
  'hero',
  'solutions',
  'services',
  'industries',
  'impact',
  'approach',
  'insights',
  'about',
  'strategic',
  'legalities',
  'customers',
  'gallery',
  'testimonials',
  'faq',
  'cta',
  'contact',
]

export default function LandingPage() {
  const { data, isLoading, isError } = useSite()

  useEffect(() => {
    if (!data || !window.location.hash) return
    const id = decodeURIComponent(window.location.hash.slice(1))
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' })
    }, 80)
    return () => window.clearTimeout(timer)
  }, [data])

  useEffect(() => {
    if (!data) return
    const s = data.settings
    if (s['meta.title']) document.title = s['meta.title']
    const setMeta = (name: string, content?: string | null) => {
      if (!content) return
      let tag = document.querySelector(`meta[name="${name}"]`)
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', name)
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', content)
    }
    setMeta('description', s['meta.description'])
    setMeta('theme-color', s['meta.theme_color'])
  }, [data])

  if (isLoading) return <div style={center}>Memuat…</div>
  if (isError || !data) return <div style={center}>Gagal memuat data situs.</div>

  const s = data.settings
  const order = data.page_sections?.home ?? DEFAULT_SECTIONS

  const blocks: Record<string, ReactNode> = {
    hero: <HeroSlider slides={data.hero_slides} />,
    solutions: <Solutions settings={s} />,
    services: <Services services={data.services} settings={s} whatsapp={s['contact.whatsapp_number'] || ''} />,
    industries: <Industries settings={s} industries={data.industries} />,
    impact: <ImpactStats settings={s} stats={data.impact_stats} />,
    approach: <Approach settings={s} items={data.approach_items} />,
    insights: <Insights settings={s} cards={data.insight_cards} />,
    about: <About settings={s} />,
    strategic: <Strategic settings={s} values={data.values} missions={data.mission_items} />,
    legalities: <Legalities settings={s} legalities={data.legalities} />,
    customers: <Customers settings={s} partners={data.partners} />,
    gallery: <Gallery categories={data.gallery_categories} images={data.gallery_images} settings={s} />,
    testimonials: <Testimonials settings={s} testimonials={data.testimonials} />,
    faq: <Faq settings={s} faqs={data.faqs} />,
    cta: <CtaBanner settings={s} />,
    contact: <Contact settings={s} contactLines={data.contact_lines} />,
  }

  return (
    <>
      <Header settings={s} services={data.services} industries={data.industries} />
      <main id="top">
        {order.map((key) => {
          const block = blocks[key]
          return block ? <Fragment key={key}>{block}</Fragment> : null
        })}
      </main>
      <SiteFooter settings={s} footerLinks={data.footer_links} />
      <WhatsAppFloat settings={s} services={data.services} />
    </>
  )
}
