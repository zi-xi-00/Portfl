import { connectDB } from '@/lib/db'
import { Content, type IContent } from '@/lib/models/Content'
import Navbar from '@/components/landing/Navbar'
import Hero from '@/components/landing/Hero'
import Services from '@/components/landing/Services'
import WhyChooseUs from '@/components/landing/WhyChooseUs'
import BannerSlider from '@/components/landing/BannerSlider'
import Contact from '@/components/landing/Contact'
import Footer from '@/components/landing/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import type { Metadata } from 'next'

async function getContent(): Promise<IContent | null> {
  try {
    await connectDB()
    const doc = await Content.findOne().lean() as IContent | null
    if (doc) return doc
    const created = await Content.create({})
    return created.toObject() as unknown as IContent
  } catch {
    return null
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContent()
  const seo = content?.seo
  return {
    title: seo?.title ?? 'AirTac — Premium AC & HVAC Services in UAE',
    description: seo?.description ?? 'Professional AC installation, maintenance, and repair services across the UAE.',
    keywords: seo?.keywords ?? 'AC repair UAE, HVAC Dubai, AirTac',
  }
}

export default async function Home() {
  const content = await getContent()

  if (!content) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold gradient-text mb-4">AirTac</h1>
          <p className="text-slate-400">Site is being set up. Please check back shortly.</p>
        </div>
      </main>
    )
  }

  const waNumber = content.contact?.whatsappNumber ?? '971502570017'
  const waMessage = content.contact?.whatsappMessage ?? "Hi AirTac, I'd like to know more."
  const sections = content.sections ?? {}

  return (
    <>
      <Navbar whatsappNumber={waNumber} whatsappMessage={waMessage} />
      <main>
        {sections.hero !== false && (
          <Hero
            headline={content.hero?.headline ?? 'Next-Gen Air Solutions'}
            subheadline={content.hero?.subheadline ?? 'AirTac'}
            subtext={content.hero?.subtext ?? 'Premium HVAC & air conditioning services across the UAE.'}
            ctaText={content.hero?.ctaText ?? 'Chat on WhatsApp'}
            whatsappNumber={waNumber}
            whatsappMessage={waMessage}
          />
        )}
        {sections.services !== false && (
          <Services services={content.services ?? []} />
        )}
        {sections.whyChooseUs !== false && (
          <WhyChooseUs
            heading={content.whyChooseUs?.heading ?? 'Why Choose AirTac?'}
            subtext={content.whyChooseUs?.subtext ?? 'Trusted by hundreds of homes and businesses.'}
            stats={content.whyChooseUs?.stats ?? []}
            highlights={content.whyChooseUs?.highlights ?? []}
          />
        )}
        {sections.banners !== false && (
          <BannerSlider banners={content.banners ?? []} />
        )}
        {sections.contact !== false && (
          <Contact
            heading={content.contact?.heading ?? 'Get in Touch'}
            subtext={content.contact?.subtext ?? 'Chat with us on WhatsApp — we respond fast.'}
            whatsappNumber={waNumber}
            whatsappMessage={waMessage}
            email={content.contact?.email ?? 'info@airtac.ae'}
            address={content.contact?.address ?? 'Dubai, United Arab Emirates'}
          />
        )}
        <Footer
          tagline={content.footer?.tagline ?? 'Cooling the UAE, one space at a time.'}
          copyright={content.footer?.copyright ?? '© 2024 AirTac. All rights reserved.'}
          whatsappNumber={waNumber}
          whatsappMessage={waMessage}
        />
      </main>
      <WhatsAppButton number={waNumber} message={waMessage} />
    </>
  )
}
