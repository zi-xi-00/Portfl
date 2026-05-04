'use client'

import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { CheckCircle } from 'lucide-react'
import { useEffect, useRef } from 'react'

interface Stat {
  number: string
  label: string
}

interface WhyChooseUsProps {
  heading: string
  subtext: string
  stats: Stat[]
  highlights: string[]
}

function AnimatedCounter({ value }: { value: string }) {
  const numMatch = value.match(/\d+/)
  const suffix = value.replace(/\d+/, '')
  const num = numMatch ? parseInt(numMatch[0]) : 0
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => `${Math.round(v)}${suffix}`)
  const [ref, inView] = useInView({ triggerOnce: true })
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (inView && !hasAnimated.current && num > 0) {
      hasAnimated.current = true
      const ctrl = animate(count, num, { duration: 2, ease: 'easeOut' })
      return ctrl.stop
    }
  }, [inView, count, num])

  if (!num) {
    return <span ref={ref}>{value}</span>
  }

  return (
    <motion.span ref={ref}>
      {rounded}
    </motion.span>
  )
}

export default function WhyChooseUs({ heading, subtext, stats, highlights }: WhyChooseUsProps) {
  return (
    <section id="why-us" className="py-24 lg:py-32 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/10 via-transparent to-cyan-950/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text + Highlights */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
              Why AirTac
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-100 mb-5 leading-tight">
              {heading}
            </h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">{subtext}</p>

            {/* Highlights list */}
            <ul className="space-y-3">
              {highlights.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="flex items-center gap-3 text-slate-300"
                >
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right: Stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 gap-5"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="glass rounded-2xl p-8 text-center group hover:bg-blue-600/5 transition-colors duration-300"
              >
                <div className="text-4xl sm:text-5xl font-bold gradient-text mb-2">
                  <AnimatedCounter value={stat.number} />
                </div>
                <div className="text-slate-400 text-sm font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
