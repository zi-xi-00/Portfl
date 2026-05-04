'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  Wind,
  Wrench,
  Zap,
  Thermometer,
  Shield,
  Star,
  Settings,
  CheckCircle,
  LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Wind,
  Wrench,
  Zap,
  Thermometer,
  Shield,
  Star,
  Settings,
  CheckCircle,
}

interface Service {
  _id?: string
  icon: string
  title: string
  description: string
  enabled: boolean
}

interface ServicesProps {
  services: Service[]
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Services({ services }: ServicesProps) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const active = services.filter((s) => s.enabled)

  return (
    <section id="services" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto section-padding">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
            What We Do
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-100 mb-5">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Comprehensive AC and HVAC solutions delivered by certified professionals across the UAE.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {active.map((service, i) => {
            const Icon = iconMap[service.icon] ?? Zap
            return (
              <motion.div
                key={service._id ?? i}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className="group relative glass rounded-2xl p-7 cursor-default overflow-hidden"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 via-transparent to-cyan-500/0 group-hover:from-blue-600/5 group-hover:to-cyan-500/5 transition-all duration-500 rounded-2xl" />

                {/* Icon */}
                <div className="relative inline-flex items-center justify-center w-14 h-14 rounded-xl bg-blue-600/10 border border-blue-500/20 mb-5 group-hover:bg-blue-600/20 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-blue-400 group-hover:text-blue-300 transition-colors duration-300" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-slate-100 mb-3 group-hover:text-white transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">
                  {service.description}
                </p>

                {/* Bottom border accent */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
