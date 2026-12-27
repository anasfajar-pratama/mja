import { useEffect } from 'react'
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

export default function LandingPage() {
  const { data, isLoading, isError } = useSite()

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

  return (
    <>
      <Header settings={s} services={data.services} industries={data.industries} />
      <main id="top">
        <HeroSlider slides={data.hero_slides} />
        <Solutions settings={s} />
        <Services services={data.services} settings={s} whatsapp={s['contact.whatsapp_number'] || ''} />
        <Industries settings={s} industries={data.industries} />
        <ImpactStats settings={s} stats={data.impact_stats} />
        <Approach settings={s} items={data.approach_items} />
        <Insights settings={s} cards={data.insight_cards} />
        <About settings={s} />
        <Strategic settings={s} values={data.values} missions={data.mission_items} />
        <Legalities settings={s} legalities={data.legalities} />
        <Customers settings={s} partners={data.partners} />
        <Gallery categories={data.gallery_categories} images={data.gallery_images} settings={s} />
        <Testimonials settings={s} testimonials={data.testimonials} />
        <Faq settings={s} faqs={data.faqs} />
        <CtaBanner settings={s} />
        <Contact settings={s} contactLines={data.contact_lines} />
      </main>
      <SiteFooter settings={s} footerLinks={data.footer_links} />
      <WhatsAppFloat settings={s} services={data.services} />
    </>
  )
}
