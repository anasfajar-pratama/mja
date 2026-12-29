export interface SettingMap {
  [key: string]: string | null
}

export interface HeroStat {
  value: string
  label: string
}

export interface HeroHighlight {
  icon: string
  title: string
  subtitle: string
}

export interface HeroSlide {
  id: number
  variant: 'dark' | 'light' | 'video'
  eyebrow: string | null
  title_html: string | null
  lead: string | null
  btn_primary_label: string | null
  btn_primary_href: string | null
  btn_secondary_label: string | null
  btn_secondary_href: string | null
  image_path: string | null
  image_mini: string | null
  video_path: string | null
  badge_title: string | null
  badge_text: string | null
  stats: HeroStat[] | null
  highlights: HeroHighlight[] | null
  sort: number
  is_active: boolean
}

export interface Feature {
  id: number
  icon: string | null
  title: string
  text: string | null
  sort: number
  is_active: boolean
}

export interface SubService {
  id: number
  service_id: number
  service_title?: string | null
  title: string
  summary: string | null
  description: string | null
  image_path: string | null
  sort: number
  is_active: boolean
}

export interface Service {
  id: number
  slug: string
  icon: string | null
  tag_label: string | null
  category: string | null
  title: string
  summary: string | null
  description: string | null
  image_path: string | null
  chips: string[] | null
  benefits: string[] | null
  sectors: string[] | null
  is_featured: boolean
  sort: number
  is_active: boolean
  sub_services?: SubService[]
}

export interface Partner {
  id: number
  name: string
  logo_path: string | null
  sort: number
  is_active: boolean
}

export interface GalleryImage {
  id: number
  category: string
  image_path: string
  sort: number
  is_active: boolean
}

export interface Legality {
  id: number
  label: string
  value: string | null
  is_full_width: boolean
  sort: number
  is_active: boolean
}

export interface CompanyValue {
  id: number
  letter: string
  title: string
  description: string | null
  sort: number
  is_active: boolean
}

export interface MissionItem {
  id: number
  text: string
  sort: number
  is_active: boolean
}

export interface Faq {
  id: number
  question: string
  answer: string | null
  sort: number
  is_active: boolean
}

export interface Testimonial {
  id: number
  quote: string
  name: string
  role: string | null
  initials: string | null
  rating: number
  sort: number
  is_active: boolean
}

export interface ContactLine {
  id: number
  label: string
  value: string | null
  href: string | null
  is_link: boolean
  sort: number
  is_active: boolean
}

export interface FooterLink {
  id: number
  area: 'nav' | 'services'
  label: string
  href: string | null
  sort: number
}

export interface Industry {
  id: number
  name: string
  description: string | null
  icon: string | null
  sort: number
  is_active: boolean
}

export interface ImpactStat {
  id: number
  value: string
  label: string
  sort: number
  is_active: boolean
}

export interface ApproachItem {
  id: number
  icon: string | null
  title: string
  text: string | null
  image_path: string | null
  sort: number
  is_active: boolean
}

export interface InsightCard {
  id: number
  title: string
  text: string | null
  image_path: string | null
  cta_label: string | null
  cta_href: string | null
  sort: number
  is_active: boolean
}

export interface SpeakUpSection {
  id: number
  icon: string | null
  title: string
  body: string | null
  sort: number
  is_active: boolean
}

export interface SpeakUpReport {
  id: number
  reference: string
  confidentiality: 'rahasia' | 'anonim'
  reporter_name: string | null
  reporter_relation: string
  reporter_company: string | null
  reporter_email: string | null
  reporter_phone: string | null
  category: string
  incident_date: string | null
  incident_location: string | null
  involved_parties: string | null
  description: string
  attachment_path: string | null
  status: 'baru' | 'diproses' | 'selesai'
  admin_note: string | null
  created_at: string
  updated_at: string
}

export interface AuditLog {
  id: number
  user_id: number | null
  user_name: string | null
  action: string
  resource: string | null
  resource_id: number | null
  description: string | null
  ip_address: string | null
  user_agent: string | null
  created_at: string
  updated_at: string
}

export interface AdminUser {
  id: number
  name: string
  email: string
  role: 'administrator' | 'admin'
  avatar_path: string | null
  created_at: string
  updated_at: string
}

export interface SiteData {
  settings: SettingMap
  hero_slides: HeroSlide[]
  features: Feature[]
  services: Service[]
  partners: Partner[]
  gallery_categories: string[]
  gallery_images: GalleryImage[]
  legalities: Legality[]
  values: CompanyValue[]
  mission_items: MissionItem[]
  faqs: Faq[]
  testimonials: Testimonial[]
  contact_lines: ContactLine[]
  industries: Industry[]
  impact_stats: ImpactStat[]
  approach_items: ApproachItem[]
  insight_cards: InsightCard[]
  speakup_sections: SpeakUpSection[]
  page_sections: Record<string, string[]>
  footer_links: { nav: FooterLink[]; services: FooterLink[] }
}
