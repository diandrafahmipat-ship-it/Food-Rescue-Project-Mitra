import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { stagger, fadeUp } from '@/lib/motion'
import {
  ArrowLeft, Camera, CheckCircle2, Leaf, Flame, Snowflake,
  Scale, Clock, RotateCcw, ChevronDown, Loader2
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '@/lib/store-context'
import { cn } from '@/lib/utils'

// ─── Types ───────────────────────────────────────────────────────────────────
const FRESHNESS_CHIPS = [
  { id: 'safe',   icon: '✅', label: 'Aman Dikonsumsi' },
  { id: 'fridge', icon: '❄️', label: 'Simpan di Lemari Es' },
  { id: 'reheat', icon: '🔥', label: 'Panaskan Sebelum Dimakan' },
] as const

const CATEGORIES = [
  'Roti & Biji-bijian',
  'Makanan Siap Saji',
  'Sayuran & Buah',
  'Produk Susu',
  'Daging & Seafood',
  'Minuman',
  'Kue & Dessert',
  'Lainnya',
]

const DAYS = [
  { key: 'sen', label: 'S' },
  { key: 'sel', label: 'S' },
  { key: 'rab', label: 'R' },
  { key: 'kam', label: 'K' },
  { key: 'jum', label: 'J' },
  { key: 'sab', label: 'S' },
  { key: 'min', label: 'M' },
]

// ─── Shared Input Style ───────────────────────────────────────────────────────
const inputCls = "w-full px-4 py-3 rounded-xl bg-[#F1F3F5] border border-transparent focus:bg-white focus:border-[#00A36C]/40 focus:ring-2 focus:ring-[#00A36C]/20 transition-all outline-none text-zinc-800 placeholder:text-zinc-400"
const labelCls = "text-sm font-semibold text-zinc-600 block mb-1.5"

// ─── Section Card ─────────────────────────────────────────────────────────────
function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.div
      variants={fadeUp}
      className="bg-white rounded-2xl shadow-sm border border-zinc-100/80 overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-zinc-50">
        <h3 className="text-sm font-bold text-zinc-800 uppercase tracking-wider">{title}</h3>
      </div>
      <div className="p-5 space-y-4">{children}</div>
    </motion.div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function MitraNewListing() {
  const navigate = useNavigate()
  const { addListing } = useStore()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  // Section 1 — Media & Info Dasar
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0])

  // Section 2 — Detail & Kesegaran
  const [description, setDescription] = useState('')
  const [freshness, setFreshness] = useState<string[]>([])
  const [weight, setWeight] = useState<string>('')

  // Section 3 — Harga & Ketersediaan
  const [originalPrice, setOriginalPrice] = useState<string>('')
  const [discountPrice, setDiscountPrice] = useState<string>('')
  const [stock, setStock] = useState<string>('1')

  // Section 4 — Waktu & Otomatisasi
  const [expiryTime, setExpiryTime] = useState('18:00')
  const [isAutoUpload, setIsAutoUpload] = useState(false)
  const [activeDays, setActiveDays] = useState<string[]>([])

  // Derived discount percentage
  const discountPct = (() => {
    const orig = parseFloat(originalPrice)
    const disc = parseFloat(discountPrice)
    if (orig > 0 && disc > 0 && disc < orig) {
      return Math.round(((orig - disc) / orig) * 100)
    }
    return null
  })()

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setPhotoPreview(reader.result as string)
    reader.readAsDataURL(file)
  }

  const toggleFreshness = (id: string) => {
    setFreshness(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    )
  }

  const toggleDay = (key: string) => {
    setActiveDays(prev =>
      prev.includes(key) ? prev.filter(d => d !== key) : [...prev, key]
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    addListing({
      name,
      originalPrice: Number(originalPrice) || 0,
      discountPrice: Number(discountPrice) || 0,
      stock: Number(stock) || 1,
      expiry: `Hari ini, ${expiryTime}`,
      image: photoPreview || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80',
      status: 'active',
    })

    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
      setTimeout(() => navigate('/dashboard/mitra/food'), 1800)
    }, 1000)
  }

  // ─── Success Screen ─────────────────────────────────────────────────────────
  if (isSuccess) {
    return (
      <main className="flex-1 flex items-center justify-center p-6 min-h-[60vh]">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18 }}
          className="flex flex-col items-center text-center space-y-4 max-w-xs"
        >
          <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-[#00A36C]" />
          </div>
          <h2 className="text-2xl font-black text-zinc-800">Daftar Diterbitkan!</h2>
          <p className="text-zinc-500 text-sm leading-relaxed">
            Item <span className="font-semibold text-zinc-700">"{name}"</span> sekarang sudah aktif dan dapat dilihat oleh pelanggan.
          </p>
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <Loader2 className="w-3 h-3 animate-spin" />
            Mengalihkan ke Inventaris…
          </div>
        </motion.div>
      </main>
    )
  }

  // ─── Main Form ──────────────────────────────────────────────────────────────
  return (
    <main className="flex-1 min-h-screen" style={{ backgroundColor: '#F8F9FA' }}>
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handlePhoto}
      />

      <form onSubmit={handleSubmit}>
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="max-w-2xl mx-auto px-4 pt-5 pb-36 space-y-4"
        >
          {/* ── Header ── */}
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-2">
            <Link
              to="/dashboard/mitra/inventory"
              className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-zinc-400 hover:text-[#00A36C] hover:bg-emerald-50 transition-colors shadow-sm border border-zinc-100 shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="text-xl font-black text-zinc-800 leading-tight">Tambah Item Baru</h1>
              <p className="text-xs text-zinc-400 mt-0.5">Isi detail item penyelamatan makanan</p>
            </div>
          </motion.div>

          {/* ──────────────────────────────────────────────────────────────────
              SECTION 1 — Media & Info Dasar
          ─────────────────────────────────────────────────────────────────── */}
          <SectionCard title="📸  Media & Info Dasar">
            {/* Photo Upload */}
            <div>
              <label className={labelCls}>Foto Item</label>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                  "w-full rounded-2xl border-2 border-dashed transition-all overflow-hidden",
                  photoPreview
                    ? "border-[#00A36C]/40 h-48"
                    : "border-zinc-200 hover:border-[#00A36C]/50 bg-[#F8F9FA] hover:bg-emerald-50/30 h-40"
                )}
              >
                {photoPreview ? (
                  <div className="relative w-full h-full">
                    <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white gap-1.5 opacity-0 hover:opacity-100 transition-opacity">
                      <Camera className="w-6 h-6" />
                      <span className="text-xs font-semibold">Ganti Foto</span>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full gap-2 py-6">
                    <div className="w-14 h-14 rounded-full bg-white shadow-sm flex items-center justify-center">
                      <Camera className="w-7 h-7 text-[#00A36C]" />
                    </div>
                    <p className="font-semibold text-zinc-600 text-sm">Unggah Foto Makanan</p>
                    <p className="text-xs text-zinc-400">JPG, PNG — Maks. 5MB</p>
                  </div>
                )}
              </button>
            </div>

            {/* Nama Item */}
            <div>
              <label className={labelCls}>Nama Item <span className="text-red-400">*</span></label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="contoh. Kotak Kue Akhir Hari"
                className={inputCls}
              />
            </div>

            {/* Kategori */}
            <div>
              <label className={labelCls}>Kategori</label>
              <div className="relative">
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className={cn(inputCls, "appearance-none pr-10 cursor-pointer")}
                >
                  {CATEGORIES.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
              </div>
            </div>
          </SectionCard>

          {/* ──────────────────────────────────────────────────────────────────
              SECTION 2 — Detail & Kesegaran
          ─────────────────────────────────────────────────────────────────── */}
          <SectionCard title="🌿  Detail & Kesegaran">
            {/* Deskripsi */}
            <div>
              <label className={labelCls}>Deskripsi Isi</label>
              <textarea
                rows={4}
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Jelaskan isi, bahan, atau komposisi item ini. Contoh: Berisi 5 croissant mentega, 2 muffin blueberry, dan 1 focaccia rosemary…"
                className={cn(inputCls, "resize-none leading-relaxed")}
              />
              <p className="text-xs text-zinc-400 mt-1.5">Deskripsi detail membantu pelanggan memilih dengan percaya diri.</p>
            </div>

            {/* Freshness Chips */}
            <div>
              <label className={labelCls}>Akreditasi Kesegaran</label>
              <div className="flex flex-wrap gap-2 mt-1">
                {FRESHNESS_CHIPS.map(chip => {
                  const active = freshness.includes(chip.id)
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => toggleFreshness(chip.id)}
                      className={cn(
                        "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border transition-all active:scale-95 cursor-pointer select-none",
                        active
                          ? "bg-[#00A36C] text-white border-[#00A36C] shadow-sm"
                          : "bg-[#F1F3F5] text-zinc-600 border-transparent hover:border-zinc-200"
                      )}
                    >
                      <span>{chip.icon}</span>
                      <span>{chip.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Estimasi Berat */}
            <div>
              <label className={labelCls}>
                <span className="flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5 text-zinc-400" />
                  Estimasi Berat (kg)
                </span>
              </label>
              <input
                type="number"
                min="0.1"
                step="0.1"
                value={weight}
                onChange={e => setWeight(e.target.value)}
                placeholder="contoh. 1.5"
                className={cn(inputCls, "max-w-[160px]")}
              />
              <p className="text-xs text-zinc-400 mt-1.5 flex items-center gap-1">
                <Leaf className="w-3 h-3 text-emerald-500 shrink-0" />
                Digunakan otomatis untuk menghitung dampak penghematan CO₂ di aplikasi konsumen.
              </p>
            </div>
          </SectionCard>

          {/* ──────────────────────────────────────────────────────────────────
              SECTION 3 — Harga & Ketersediaan
          ─────────────────────────────────────────────────────────────────── */}
          <SectionCard title="💰  Harga & Ketersediaan">
            {/* Harga Side-by-Side */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Harga Asli (Rp) <span className="text-red-400">*</span></label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-zinc-400">Rp</span>
                  <input
                    type="number"
                    required
                    min="0"
                    value={originalPrice}
                    onChange={e => setOriginalPrice(e.target.value)}
                    placeholder="0"
                    className={cn(inputCls, "pl-9")}
                  />
                </div>
              </div>
              <div>
                <label className={labelCls}>
                  <span className="flex items-center gap-1.5">
                    Harga Hemat (Rp) <span className="text-red-400">*</span>
                    {discountPct !== null && (
                      <span className="ml-auto text-[10px] font-black text-[#00A36C] bg-emerald-50 px-1.5 py-0.5 rounded-full">
                        -{discountPct}%
                      </span>
                    )}
                  </span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#00A36C]">Rp</span>
                  <input
                    type="number"
                    required
                    min="0"
                    value={discountPrice}
                    onChange={e => setDiscountPrice(e.target.value)}
                    placeholder="0"
                    className={cn(inputCls, "pl-9 border-emerald-200/80 bg-emerald-50/40 text-[#00A36C] font-bold focus:bg-white")}
                  />
                </div>
              </div>
            </div>

            {/* Kuantitas */}
            <div>
              <label className={labelCls}>Kuantitas / Porsi <span className="text-red-400">*</span></label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStock(s => String(Math.max(1, Number(s) - 1)))}
                  className="w-10 h-10 rounded-full bg-[#F1F3F5] flex items-center justify-center text-zinc-600 hover:bg-zinc-200 transition-colors text-xl font-bold shrink-0 cursor-pointer"
                >−</button>
                <input
                  type="number"
                  required
                  min="1"
                  value={stock}
                  onChange={e => setStock(e.target.value)}
                  className={cn(inputCls, "text-center font-bold text-lg w-24")}
                />
                <button
                  type="button"
                  onClick={() => setStock(s => String(Number(s) + 1))}
                  className="w-10 h-10 rounded-full bg-[#F1F3F5] flex items-center justify-center text-zinc-600 hover:bg-zinc-200 transition-colors text-xl font-bold shrink-0 cursor-pointer"
                >+</button>
                <span className="text-sm text-zinc-400">porsi tersedia</span>
              </div>
            </div>
          </SectionCard>

          {/* ──────────────────────────────────────────────────────────────────
              SECTION 4 — Waktu & Otomatisasi
          ─────────────────────────────────────────────────────────────────── */}
          <SectionCard title="⏰  Waktu & Otomatisasi">
            {/* Batas Waktu */}
            <div>
              <label className={labelCls}>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-zinc-400" />
                  Batas Waktu Pengambilan
                </span>
              </label>
              <input
                type="time"
                required
                value={expiryTime}
                onChange={e => setExpiryTime(e.target.value)}
                className={cn(inputCls, "max-w-[180px]")}
              />
            </div>

            {/* Auto-Upload Toggle */}
            <div className="bg-[#F8F9FA] rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center">
                    <RotateCcw className="w-4 h-4 text-[#00A36C]" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-zinc-700">Jadikan Item Rutin</p>
                    <p className="text-xs text-zinc-400">Auto-Upload terjadwal</p>
                  </div>
                </div>
                {/* Toggle Switch */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={isAutoUpload}
                  onClick={() => setIsAutoUpload(v => !v)}
                  className={cn(
                    "relative w-12 h-6 rounded-full transition-colors duration-200 cursor-pointer shrink-0",
                    isAutoUpload ? "bg-[#00A36C]" : "bg-zinc-300"
                  )}
                >
                  <span className={cn(
                    "absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200",
                    isAutoUpload ? "translate-x-[26px]" : "translate-x-0.5"
                  )} />
                </button>
              </div>

              <AnimatePresence>
                {isAutoUpload && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="text-xs text-zinc-500 mb-3 leading-relaxed">
                      Sistem akan otomatis mengunggah item ini setiap hari yang dipilih tanpa perlu input manual.
                    </p>
                    <div className="flex gap-2 flex-wrap">
                      {DAYS.map((day, i) => {
                        const active = activeDays.includes(day.key)
                        return (
                          <button
                            key={day.key}
                            type="button"
                            onClick={() => toggleDay(day.key)}
                            className={cn(
                              "w-9 h-9 rounded-full text-xs font-black transition-all cursor-pointer select-none active:scale-95",
                              active
                                ? "bg-[#00A36C] text-white shadow-sm"
                                : "bg-white text-zinc-500 border border-zinc-200 hover:border-[#00A36C]/40"
                            )}
                          >
                            {day.label}
                          </button>
                        )
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </SectionCard>
        </motion.div>

        {/* ── Sticky Bottom CTA ─────────────────────────────────────────────── */}
        <div className="fixed bottom-0 left-0 right-0 z-30 pointer-events-none">
          {/* Safe area for bottom nav on mobile — push content above bottom nav */}
          <div className="pointer-events-auto">
            <div className="bg-gradient-to-t from-[#F8F9FA] via-[#F8F9FA]/95 to-transparent pt-6 pb-24 lg:pb-6 px-4">
              <div className="max-w-2xl mx-auto flex gap-3">
                <Link
                  to="/dashboard/mitra/food"
                  className="px-6 py-4 rounded-2xl font-bold text-zinc-500 bg-white border border-zinc-200 hover:bg-zinc-50 transition-colors text-sm shrink-0"
                >
                  Batal
                </Link>
                <button
                  type="submit"
                  disabled={isSubmitting || !name}
                  className={cn(
                    "flex-1 py-4 rounded-2xl font-black text-white text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-700/20",
                    isSubmitting || !name
                      ? "bg-zinc-300 cursor-not-allowed"
                      : "bg-[#00A36C] hover:bg-[#008f5e] active:scale-[0.98] cursor-pointer"
                  )}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Menerbitkan…
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Simpan & Terbitkan
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </main>
  )
}
