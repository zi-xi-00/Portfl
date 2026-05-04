'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Banner {
  _id?: string
  imageUrl: string
  title: string
  subtitle: string
  enabled: boolean
  order: number
}

interface BannerSliderProps {
  banners: Banner[]
}

const AUTOPLAY_INTERVAL = 5000

export default function BannerSlider({ banners }: BannerSliderProps) {
  const active = [...banners]
    .filter((b) => b.enabled)
    .sort((a, b) => a.order - b.order)

  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const go = useCallback(
    (next: number) => {
      setDirection(next > current ? 1 : -1)
      setCurrent(next)
    },
    [current]
  )

  const prev = useCallback(() => go(current === 0 ? active.length - 1 : current - 1), [current, active.length, go])
  const next = useCallback(() => go(current === active.length - 1 ? 0 : current + 1), [current, active.length, go])

  useEffect(() => {
    if (active.length <= 1) return
    const id = setInterval(next, AUTOPLAY_INTERVAL)
    return () => clearInterval(id)
  }, [next, active.length])

  if (active.length === 0) {
    return (
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="glass rounded-3xl h-64 flex items-center justify-center">
            <p className="text-slate-500">No banners configured. Add some in the admin panel.</p>
          </div>
        </div>
      </section>
    )
  }

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? '-100%' : '100%', opacity: 0 }),
  }

  return (
    <section id="banners" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
            Gallery
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-100">
            Our <span className="gradient-text">Work</span>
          </h2>
        </motion.div>

        <div className="relative rounded-3xl overflow-hidden" style={{ aspectRatio: '21/9' }}>
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={active[current].imageUrl}
                alt={active[current].title || 'Banner'}
                fill
                className="object-cover"
                priority={current === 0}
                sizes="(max-width: 1280px) 100vw, 1280px"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Caption */}
              {(active[current].title || active[current].subtitle) && (
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    {active[current].title && (
                      <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                        {active[current].title}
                      </h3>
                    )}
                    {active[current].subtitle && (
                      <p className="text-slate-300 text-lg">{active[current].subtitle}</p>
                    )}
                  </motion.div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation arrows */}
          {active.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-4 top-1/2 -translate-y-1/2 glass p-3 rounded-full hover:bg-white/10 transition-colors z-10"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>
              <button
                onClick={next}
                className="absolute right-4 top-1/2 -translate-y-1/2 glass p-3 rounded-full hover:bg-white/10 transition-colors z-10"
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </button>

              {/* Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {active.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => go(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === current ? 'w-6 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/60'
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
