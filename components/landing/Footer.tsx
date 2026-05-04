'use client'

import { motion } from 'framer-motion'

interface FooterProps {
  tagline: string
  copyright: string
  whatsappNumber: string
  whatsappMessage: string
}

export default function Footer({ tagline, copyright, whatsappNumber, whatsappMessage }: FooterProps) {
  const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <footer className="border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center gap-6"
        >
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="white" strokeWidth="2">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" />
                <path strokeLinecap="round" d="M12 6v2M12 16v2" />
              </svg>
            </div>
            <span className="text-2xl font-bold gradient-text">AirTac</span>
          </div>

          {/* Tagline */}
          <p className="text-slate-500 max-w-sm">{tagline}</p>

          {/* Quick links */}
          <nav className="flex flex-wrap justify-center gap-6 text-slate-500 text-sm">
            {[
              { label: 'Home', href: '#home' },
              { label: 'Services', href: '#services' },
              { label: 'About', href: '#why-us' },
              { label: 'Contact', href: '#contact' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-slate-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-400 transition-colors"
            >
              WhatsApp
            </a>
          </nav>

          {/* Divider */}
          <div className="w-full max-w-xs h-px bg-white/5" />

          {/* Copyright */}
          <p className="text-slate-600 text-sm">{copyright}</p>
        </motion.div>
      </div>
    </footer>
  )
}
