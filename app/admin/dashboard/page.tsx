'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import toast, { Toaster } from 'react-hot-toast'
import {
  LayoutDashboard,
  Type,
  Wrench,
  Image as ImageIcon,
  Phone,
  Settings,
  LogOut,
  ChevronRight,
  Plus,
  Trash2,
  Save,
  Eye,
  EyeOff,
  X,
  Upload,
  ToggleLeft,
  ToggleRight,
  ExternalLink,
} from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────
interface Service {
  _id?: string
  icon: string
  title: string
  description: string
  enabled: boolean
}

interface Banner {
  _id?: string
  imageUrl: string
  title: string
  subtitle: string
  enabled: boolean
  order: number
}

interface ContentData {
  hero: {
    headline: string
    subheadline: string
    subtext: string
    ctaText: string
  }
  services: Service[]
  whyChooseUs: {
    heading: string
    subtext: string
    stats: { number: string; label: string }[]
    highlights: string[]
  }
  banners: Banner[]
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
}

// ─── Icon options ─────────────────────────────────────────────────────────────
const ICON_OPTIONS = ['Wind', 'Wrench', 'Zap', 'Thermometer', 'Shield', 'Star', 'Settings', 'CheckCircle']

// ─── Sidebar tabs ─────────────────────────────────────────────────────────────
const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'hero', label: 'Hero Section', icon: Type },
  { id: 'services', label: 'Services', icon: Wrench },
  { id: 'why', label: 'Why Choose Us', icon: Settings },
  { id: 'banners', label: 'Banners', icon: ImageIcon },
  { id: 'contact', label: 'Contact', icon: Phone },
  { id: 'sections', label: 'Sections', icon: Eye },
  { id: 'seo', label: 'SEO', icon: Settings },
]

// ─── Input components ─────────────────────────────────────────────────────────
function Field({
  label,
  value,
  onChange,
  multiline = false,
  placeholder = '',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  multiline?: boolean
  placeholder?: string
}) {
  const cls =
    'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500/50 transition-all text-sm'
  return (
    <div>
      <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1.5">{label}</label>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          className={cls + ' resize-none'}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cls}
        />
      )}
    </div>
  )
}

// ─── Main Dashboard ────────────────────────────────────────────────────────────
export default function Dashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('overview')
  const [content, setContent] = useState<ContentData | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  // ── Auth check ──
  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((d) => {
        if (!d.authenticated) router.replace('/admin')
      })
      .catch(() => router.replace('/admin'))
  }, [router])

  // ── Load content ──
  useEffect(() => {
    fetch('/api/content')
      .then((r) => r.json())
      .then((d) => {
        setContent(d)
        setLoading(false)
      })
      .catch(() => {
        toast.error('Failed to load content')
        setLoading(false)
      })
  }, [])

  // ── Save ──
  const save = useCallback(async () => {
    if (!content) return
    setSaving(true)
    try {
      const res = await fetch('/api/content', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content),
      })
      if (!res.ok) throw new Error()
      toast.success('Changes saved successfully!')
    } catch {
      toast.error('Failed to save changes.')
    } finally {
      setSaving(false)
    }
  }, [content])

  // ── Logout ──
  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/admin')
  }

  // ── Upload image ──
  async function uploadImage(file: File): Promise<string | null> {
    const formData = new FormData()
    formData.append('file', file)
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData })
      const data = await res.json()
      return data.url ?? null
    } catch {
      toast.error('Upload failed')
      return null
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen animated-gradient flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <svg className="animate-spin w-8 h-8 text-blue-400" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span className="text-slate-400">Loading dashboard…</span>
        </div>
      </div>
    )
  }

  if (!content) return null

  return (
    <div className="min-h-screen bg-surface-950 flex">
      <Toaster position="top-right" toastOptions={{ style: { background: '#1e293b', color: '#f1f5f9', border: '1px solid rgba(255,255,255,0.1)' } }} />

      {/* ── Sidebar ── */}
      <aside
        className={`fixed left-0 top-0 bottom-0 z-40 flex flex-col transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-16'
        } glass-dark border-r border-white/5`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 p-4 border-b border-white/5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex-shrink-0 flex items-center justify-center">
            <span className="text-white text-xs font-bold">AT</span>
          </div>
          {sidebarOpen && <span className="font-bold text-white truncate">AirTac Admin</span>}
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {TABS.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-600/20 text-blue-300 border border-blue-500/20'
                    : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {sidebarOpen && <span className="truncate">{tab.label}</span>}
              </button>
            )
          })}
        </nav>

        {/* Bottom actions */}
        <div className="p-3 border-t border-white/5 space-y-1">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-all"
          >
            <ExternalLink className="w-4 h-4 flex-shrink-0" />
            {sidebarOpen && <span>View Site</span>}
          </a>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-500 hover:text-red-400 hover:bg-red-500/5 transition-all"
          >
            <LogOut className="w-4 h-4 flex-shrink-0" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>

        {/* Toggle button */}
        <button
          onClick={() => setSidebarOpen((o) => !o)}
          className="absolute -right-3 top-20 w-6 h-6 glass border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <ChevronRight className={`w-3 h-3 text-slate-400 transition-transform ${sidebarOpen ? 'rotate-180' : ''}`} />
        </button>
      </aside>

      {/* ── Main content ── */}
      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-16'}`}>
        {/* Top bar */}
        <header className="sticky top-0 z-30 glass-dark border-b border-white/5 px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-slate-100">
              {TABS.find((t) => t.id === activeTab)?.label ?? 'Dashboard'}
            </h1>
            <p className="text-slate-500 text-xs">AirTac Content Management</p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass px-4 py-2 rounded-xl text-slate-400 hover:text-slate-200 text-sm transition-colors flex items-center gap-2"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Preview
            </a>
            <button
              onClick={save}
              disabled={saving}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white text-sm font-semibold px-5 py-2 rounded-xl transition-all hover:scale-105 active:scale-95"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving…' : 'Save Changes'}
            </button>
          </div>
        </header>

        {/* Tab panels */}
        <div className="p-6 max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              {/* ── Overview ── */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { label: 'Services', value: content.services.filter((s) => s.enabled).length, total: content.services.length },
                      { label: 'Banners', value: content.banners.filter((b) => b.enabled).length, total: content.banners.length },
                      { label: 'WhatsApp', value: `+${content.contact.whatsappNumber}`, total: null },
                      { label: 'Sections On', value: Object.values(content.sections).filter(Boolean).length, total: Object.keys(content.sections).length },
                    ].map((card) => (
                      <div key={card.label} className="glass rounded-xl p-5">
                        <div className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">{card.label}</div>
                        <div className="text-2xl font-bold text-slate-100">
                          {card.value}
                          {card.total !== null && <span className="text-slate-600 text-sm font-normal"> / {card.total}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="glass rounded-xl p-6">
                    <h3 className="text-slate-300 font-semibold mb-3">Quick Navigation</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {TABS.slice(1).map((tab) => {
                        const Icon = tab.icon
                        return (
                          <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className="flex items-center gap-2 glass px-4 py-3 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-white/5 text-sm transition-all text-left"
                          >
                            <Icon className="w-4 h-4 text-blue-400" />
                            {tab.label}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* ── Hero ── */}
              {activeTab === 'hero' && (
                <div className="glass rounded-2xl p-6 space-y-5">
                  <h2 className="text-slate-200 font-semibold">Hero Section Content</h2>
                  <Field label="Brand Name / Subheadline" value={content.hero.subheadline} onChange={(v) => setContent({ ...content, hero: { ...content.hero, subheadline: v } })} />
                  <Field label="Main Headline" value={content.hero.headline} onChange={(v) => setContent({ ...content, hero: { ...content.hero, headline: v } })} />
                  <Field label="Subtext / Description" value={content.hero.subtext} onChange={(v) => setContent({ ...content, hero: { ...content.hero, subtext: v } })} multiline />
                  <Field label="CTA Button Text" value={content.hero.ctaText} onChange={(v) => setContent({ ...content, hero: { ...content.hero, ctaText: v } })} />
                </div>
              )}

              {/* ── Services ── */}
              {activeTab === 'services' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-slate-200 font-semibold">Services ({content.services.length})</h2>
                    <button
                      onClick={() =>
                        setContent({
                          ...content,
                          services: [
                            ...content.services,
                            { icon: 'Zap', title: 'New Service', description: 'Description here.', enabled: true },
                          ],
                        })
                      }
                      className="flex items-center gap-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 text-sm px-4 py-2 rounded-xl border border-blue-500/20 transition-colors"
                    >
                      <Plus className="w-4 h-4" /> Add Service
                    </button>
                  </div>

                  {content.services.map((svc, i) => (
                    <div key={i} className="glass rounded-2xl p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 text-sm">Service #{i + 1}</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              const updated = [...content.services]
                              updated[i] = { ...updated[i], enabled: !updated[i].enabled }
                              setContent({ ...content, services: updated })
                            }}
                            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-colors ${
                              svc.enabled
                                ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                                : 'bg-slate-800 text-slate-500 border border-white/5'
                            }`}
                          >
                            {svc.enabled ? <ToggleRight className="w-3.5 h-3.5" /> : <ToggleLeft className="w-3.5 h-3.5" />}
                            {svc.enabled ? 'Enabled' : 'Disabled'}
                          </button>
                          <button
                            onClick={() => {
                              const updated = content.services.filter((_, j) => j !== i)
                              setContent({ ...content, services: updated })
                            }}
                            className="text-slate-600 hover:text-red-400 p-1.5 rounded-lg hover:bg-red-500/5 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1.5">Icon</label>
                          <select
                            value={svc.icon}
                            onChange={(e) => {
                              const updated = [...content.services]
                              updated[i] = { ...updated[i], icon: e.target.value }
                              setContent({ ...content, services: updated })
                            }}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-slate-200 focus:outline-none focus:border-blue-500/50 text-sm"
                          >
                            {ICON_OPTIONS.map((ico) => (
                              <option key={ico} value={ico} className="bg-slate-900">{ico}</option>
                            ))}
                          </select>
                        </div>
                        <Field
                          label="Title"
                          value={svc.title}
                          onChange={(v) => {
                            const updated = [...content.services]
                            updated[i] = { ...updated[i], title: v }
                            setContent({ ...content, services: updated })
                          }}
                        />
                      </div>
                      <Field
                        label="Description"
                        value={svc.description}
                        multiline
                        onChange={(v) => {
                          const updated = [...content.services]
                          updated[i] = { ...updated[i], description: v }
                          setContent({ ...content, services: updated })
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* ── Why Choose Us ── */}
              {activeTab === 'why' && (
                <div className="space-y-6">
                  <div className="glass rounded-2xl p-6 space-y-5">
                    <h2 className="text-slate-200 font-semibold">Section Content</h2>
                    <Field label="Heading" value={content.whyChooseUs.heading} onChange={(v) => setContent({ ...content, whyChooseUs: { ...content.whyChooseUs, heading: v } })} />
                    <Field label="Subtext" value={content.whyChooseUs.subtext} onChange={(v) => setContent({ ...content, whyChooseUs: { ...content.whyChooseUs, subtext: v } })} multiline />
                  </div>

                  <div className="glass rounded-2xl p-6 space-y-4">
                    <h2 className="text-slate-200 font-semibold">Stats</h2>
                    {content.whyChooseUs.stats.map((stat, i) => (
                      <div key={i} className="grid grid-cols-2 gap-4 items-end">
                        <Field
                          label="Number"
                          value={stat.number}
                          onChange={(v) => {
                            const updated = [...content.whyChooseUs.stats]
                            updated[i] = { ...updated[i], number: v }
                            setContent({ ...content, whyChooseUs: { ...content.whyChooseUs, stats: updated } })
                          }}
                        />
                        <div className="flex gap-2">
                          <div className="flex-1">
                            <Field
                              label="Label"
                              value={stat.label}
                              onChange={(v) => {
                                const updated = [...content.whyChooseUs.stats]
                                updated[i] = { ...updated[i], label: v }
                                setContent({ ...content, whyChooseUs: { ...content.whyChooseUs, stats: updated } })
                              }}
                            />
                          </div>
                          <button
                            onClick={() => {
                              const updated = content.whyChooseUs.stats.filter((_, j) => j !== i)
                              setContent({ ...content, whyChooseUs: { ...content.whyChooseUs, stats: updated } })
                            }}
                            className="mt-6 text-slate-600 hover:text-red-400 p-2 rounded-lg hover:bg-red-500/5 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                    <button
                      onClick={() => setContent({ ...content, whyChooseUs: { ...content.whyChooseUs, stats: [...content.whyChooseUs.stats, { number: '0+', label: 'New Stat' }] } })}
                      className="flex items-center gap-2 text-blue-400 text-sm hover:text-blue-300 transition-colors"
                    >
                      <Plus className="w-4 h-4" /> Add Stat
                    </button>
                  </div>

                  <div className="glass rounded-2xl p-6 space-y-4">
                    <h2 className="text-slate-200 font-semibold">Highlights (bullet points)</h2>
                    {content.whyChooseUs.highlights.map((h, i) => (
                      <div key={i} className="flex gap-2">
                        <input
                          type="text"
                          value={h}
                          onChange={(e) => {
                            const updated = [...content.whyChooseUs.highlights]
                            updated[i] = e.target.value
                            setContent({ ...content, whyChooseUs: { ...content.whyChooseUs, highlights: updated } })
                          }}
                          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-slate-200 focus:outline-none focus:border-blue-500/50 text-sm"
                        />
                        <button
                          onClick={() => {
                            const updated = content.whyChooseUs.highlights.filter((_, j) => j !== i)
                            setContent({ ...content, whyChooseUs: { ...content.whyChooseUs, highlights: updated } })
                          }}
                          className="text-slate-600 hover:text-red-400 p-2 rounded-lg hover:bg-red-500/5 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => setContent({ ...content, whyChooseUs: { ...content.whyChooseUs, highlights: [...content.whyChooseUs.highlights, 'New highlight'] } })}
                      className="flex items-center gap-2 text-blue-400 text-sm hover:text-blue-300 transition-colors"
                    >
                      <Plus className="w-4 h-4" /> Add Highlight
                    </button>
                  </div>
                </div>
              )}

              {/* ── Banners ── */}
              {activeTab === 'banners' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-slate-200 font-semibold">Banners ({content.banners.length})</h2>
                    <label className="flex items-center gap-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 text-sm px-4 py-2 rounded-xl border border-blue-500/20 transition-colors cursor-pointer">
                      <Upload className="w-4 h-4" />
                      Upload Banner
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0]
                          if (!file) return
                          const toastId = toast.loading('Uploading…')
                          const url = await uploadImage(file)
                          toast.dismiss(toastId)
                          if (url) {
                            setContent({
                              ...content,
                              banners: [
                                ...content.banners,
                                { imageUrl: url, title: '', subtitle: '', enabled: true, order: content.banners.length },
                              ],
                            })
                            toast.success('Banner uploaded!')
                          }
                        }}
                      />
                    </label>
                  </div>

                  {content.banners.length === 0 && (
                    <div className="glass rounded-2xl p-12 text-center text-slate-500">
                      No banners yet. Upload your first banner above.
                    </div>
                  )}

                  {content.banners.map((banner, i) => (
                    <div key={i} className="glass rounded-2xl p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 text-sm">Banner #{i + 1}</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              const updated = [...content.banners]
                              updated[i] = { ...updated[i], enabled: !updated[i].enabled }
                              setContent({ ...content, banners: updated })
                            }}
                            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-colors ${
                              banner.enabled
                                ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                                : 'bg-slate-800 text-slate-500 border border-white/5'
                            }`}
                          >
                            {banner.enabled ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                            {banner.enabled ? 'Visible' : 'Hidden'}
                          </button>
                          <button
                            onClick={() => {
                              const updated = content.banners.filter((_, j) => j !== i)
                              setContent({ ...content, banners: updated })
                            }}
                            className="text-slate-600 hover:text-red-400 p-1.5 rounded-lg hover:bg-red-500/5 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Preview */}
                      {banner.imageUrl && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={banner.imageUrl}
                          alt="Banner preview"
                          className="w-full h-40 object-cover rounded-xl"
                        />
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Field
                          label="Image URL"
                          value={banner.imageUrl}
                          onChange={(v) => {
                            const updated = [...content.banners]
                            updated[i] = { ...updated[i], imageUrl: v }
                            setContent({ ...content, banners: updated })
                          }}
                        />
                        <Field
                          label="Title (optional)"
                          value={banner.title}
                          onChange={(v) => {
                            const updated = [...content.banners]
                            updated[i] = { ...updated[i], title: v }
                            setContent({ ...content, banners: updated })
                          }}
                        />
                        <Field
                          label="Subtitle (optional)"
                          value={banner.subtitle}
                          onChange={(v) => {
                            const updated = [...content.banners]
                            updated[i] = { ...updated[i], subtitle: v }
                            setContent({ ...content, banners: updated })
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* ── Contact ── */}
              {activeTab === 'contact' && (
                <div className="glass rounded-2xl p-6 space-y-5">
                  <h2 className="text-slate-200 font-semibold">Contact & WhatsApp Settings</h2>
                  <Field label="Section Heading" value={content.contact.heading} onChange={(v) => setContent({ ...content, contact: { ...content.contact, heading: v } })} />
                  <Field label="Section Subtext" value={content.contact.subtext} onChange={(v) => setContent({ ...content, contact: { ...content.contact, subtext: v } })} multiline />

                  <div className="border-t border-white/5 pt-5">
                    <h3 className="text-slate-300 font-medium mb-4">WhatsApp Settings</h3>
                    <div className="space-y-4">
                      <Field
                        label="WhatsApp Number (without +)"
                        value={content.contact.whatsappNumber}
                        placeholder="971502570017"
                        onChange={(v) => setContent({ ...content, contact: { ...content.contact, whatsappNumber: v.replace(/\D/g, '') } })}
                      />
                      <Field
                        label="Pre-filled WhatsApp Message"
                        value={content.contact.whatsappMessage}
                        multiline
                        onChange={(v) => setContent({ ...content, contact: { ...content.contact, whatsappMessage: v } })}
                      />
                    </div>
                  </div>

                  <div className="border-t border-white/5 pt-5">
                    <h3 className="text-slate-300 font-medium mb-4">Other Contact Info</h3>
                    <div className="space-y-4">
                      <Field label="Email Address" value={content.contact.email} onChange={(v) => setContent({ ...content, contact: { ...content.contact, email: v } })} />
                      <Field label="Address / Location" value={content.contact.address} onChange={(v) => setContent({ ...content, contact: { ...content.contact, address: v } })} />
                    </div>
                  </div>
                </div>
              )}

              {/* ── Sections toggle ── */}
              {activeTab === 'sections' && (
                <div className="glass rounded-2xl p-6 space-y-4">
                  <h2 className="text-slate-200 font-semibold">Toggle Sections</h2>
                  <p className="text-slate-500 text-sm">Enable or disable sections on the landing page.</p>
                  {(Object.entries(content.sections) as [keyof typeof content.sections, boolean][]).map(([key, val]) => (
                    <div key={key} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                      <div>
                        <div className="text-slate-200 font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
                      </div>
                      <button
                        onClick={() =>
                          setContent({ ...content, sections: { ...content.sections, [key]: !val } })
                        }
                        className={`relative w-12 h-6 rounded-full transition-colors ${val ? 'bg-blue-600' : 'bg-slate-700'}`}
                      >
                        <span
                          className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${val ? 'translate-x-6' : ''}`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* ── SEO ── */}
              {activeTab === 'seo' && (
                <div className="glass rounded-2xl p-6 space-y-5">
                  <h2 className="text-slate-200 font-semibold">SEO Settings</h2>
                  <Field label="Page Title" value={content.seo.title} onChange={(v) => setContent({ ...content, seo: { ...content.seo, title: v } })} />
                  <Field label="Meta Description" value={content.seo.description} multiline onChange={(v) => setContent({ ...content, seo: { ...content.seo, description: v } })} />
                  <Field label="Keywords (comma-separated)" value={content.seo.keywords} onChange={(v) => setContent({ ...content, seo: { ...content.seo, keywords: v } })} />

                  <div className="border-t border-white/5 pt-5 space-y-5">
                    <h3 className="text-slate-300 font-medium">Footer</h3>
                    <Field label="Tagline" value={content.footer.tagline} onChange={(v) => setContent({ ...content, footer: { ...content.footer, tagline: v } })} />
                    <Field label="Copyright Text" value={content.footer.copyright} onChange={(v) => setContent({ ...content, footer: { ...content.footer, copyright: v } })} />
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}
