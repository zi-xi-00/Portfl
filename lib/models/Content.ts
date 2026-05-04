import mongoose, { Schema, Document } from 'mongoose'

export interface IService {
  _id?: string
  icon: string
  title: string
  description: string
  enabled: boolean
}

export interface IBanner {
  _id?: string
  imageUrl: string
  title: string
  subtitle: string
  enabled: boolean
  order: number
}

export interface IStat {
  number: string
  label: string
}

export interface IContent extends Document {
  hero: {
    headline: string
    subheadline: string
    subtext: string
    ctaText: string
    backgroundType: 'gradient' | 'image'
    backgroundImage?: string
  }
  services: IService[]
  whyChooseUs: {
    heading: string
    subtext: string
    stats: IStat[]
    highlights: string[]
  }
  banners: IBanner[]
  contact: {
    heading: string
    subtext: string
    whatsappNumber: string
    whatsappMessage: string
    email: string
    address: string
  }
  footer: {
    tagline: string
    copyright: string
  }
  seo: {
    title: string
    description: string
    keywords: string
  }
  sections: {
    hero: boolean
    services: boolean
    whyChooseUs: boolean
    banners: boolean
    contact: boolean
  }
  updatedAt: Date
}

const ServiceSchema = new Schema({
  icon: { type: String, default: 'Zap' },
  title: { type: String, required: true },
  description: { type: String, required: true },
  enabled: { type: Boolean, default: true },
})

const BannerSchema = new Schema({
  imageUrl: { type: String, required: true },
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  enabled: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
})

const ContentSchema = new Schema<IContent>(
  {
    hero: {
      headline: { type: String, default: 'Next-Gen Air Solutions' },
      subheadline: { type: String, default: 'AirTac' },
      subtext: {
        type: String,
        default:
          'Premium HVAC & air conditioning services across the UAE. Expert installation, maintenance, and repair.',
      },
      ctaText: { type: String, default: 'Chat on WhatsApp' },
      backgroundType: { type: String, enum: ['gradient', 'image'], default: 'gradient' },
      backgroundImage: { type: String, default: '' },
    },
    services: {
      type: [ServiceSchema],
      default: [
        {
          icon: 'Wind',
          title: 'AC Installation',
          description: 'Professional installation of all major brands with guaranteed workmanship.',
          enabled: true,
        },
        {
          icon: 'Wrench',
          title: 'AC Maintenance',
          description: 'Comprehensive maintenance plans to keep your systems running at peak efficiency.',
          enabled: true,
        },
        {
          icon: 'Zap',
          title: 'Emergency Repair',
          description: '24/7 rapid response team for urgent AC breakdowns and system failures.',
          enabled: true,
        },
        {
          icon: 'Thermometer',
          title: 'HVAC Solutions',
          description: 'Complete heating, ventilation, and air conditioning systems for commercial spaces.',
          enabled: true,
        },
        {
          icon: 'Shield',
          title: 'Annual Contracts',
          description: 'Tailored annual service contracts with priority response and discounted rates.',
          enabled: true,
        },
        {
          icon: 'Star',
          title: 'Deep Cleaning',
          description: 'Thorough AC unit deep cleaning for improved air quality and energy efficiency.',
          enabled: true,
        },
      ],
    },
    whyChooseUs: {
      heading: { type: String, default: 'Why Choose AirTac?' },
      subtext: {
        type: String,
        default: 'Trusted by hundreds of homes and businesses across the UAE.',
      },
      stats: {
        type: [{ number: String, label: String }],
        default: [
          { number: '500+', label: 'Happy Clients' },
          { number: '10+', label: 'Years Experience' },
          { number: '24/7', label: 'Support Available' },
          { number: '100%', label: 'Satisfaction Rate' },
        ],
      },
      highlights: {
        type: [String],
        default: [
          'Certified & licensed technicians',
          'All major AC brands serviced',
          'Same-day service available',
          'Transparent pricing — no hidden fees',
          'Insured & bonded team',
          'UAE-wide coverage',
        ],
      },
    },
    banners: {
      type: [BannerSchema],
      default: [],
    },
    contact: {
      heading: { type: String, default: 'Get in Touch' },
      subtext: {
        type: String,
        default: 'Have a question or need a quote? Chat with us on WhatsApp — we respond fast.',
      },
      whatsappNumber: { type: String, default: '971502570017' },
      whatsappMessage: { type: String, default: "Hi AirTac, I'd like to know more." },
      email: { type: String, default: 'info@airtac.ae' },
      address: { type: String, default: 'Dubai, United Arab Emirates' },
    },
    footer: {
      tagline: { type: String, default: 'Cooling the UAE, one space at a time.' },
      copyright: { type: String, default: '© 2024 AirTac. All rights reserved.' },
    },
    seo: {
      title: { type: String, default: 'AirTac — Premium AC & HVAC Services in UAE' },
      description: {
        type: String,
        default:
          'AirTac provides professional AC installation, maintenance, and repair services across the UAE. Available 24/7.',
      },
      keywords: {
        type: String,
        default: 'AC repair UAE, HVAC Dubai, air conditioning maintenance, AC installation UAE',
      },
    },
    sections: {
      hero: { type: Boolean, default: true },
      services: { type: Boolean, default: true },
      whyChooseUs: { type: Boolean, default: true },
      banners: { type: Boolean, default: true },
      contact: { type: Boolean, default: true },
    },
  },
  { timestamps: true }
)

export const Content = mongoose.models.Content || mongoose.model<IContent>('Content', ContentSchema)
