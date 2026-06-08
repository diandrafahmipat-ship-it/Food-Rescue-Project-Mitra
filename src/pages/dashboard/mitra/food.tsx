import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { stagger, fadeUp } from '@/lib/motion'
import {
  Plus, Search, Eye, StopCircle, RefreshCw, Edit2,
  Star, Timer, ChevronLeft, ChevronRight, X,
  CheckCircle2, HeartHandshake, DollarSign, Leaf
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

// ─── Data ─────────────────────────────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1, name: 'Roti Gandum Utuh (Sourdough)', category: 'Roti & Kue',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=400&auto=format&fit=crop',
    stock: 12, sold: 8, originalPrice: 28000, rescuePrice: 12500,
    status: 'Aktif', rating: 4.8, expiryTime: '18:00', expiryMinutes: 45,
  },
  {
    id: 2, name: 'Paket Kotak Kue Campur', category: 'Roti & Kue',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=400&auto=format&fit=crop',
    stock: 5, sold: 12, originalPrice: 45000, rescuePrice: 15990,
    status: 'Aktif', rating: 4.5, expiryTime: '19:30', expiryMinutes: 80,
  },
  {
    id: 3, name: 'Kantong Buah Organik Segar', category: 'Sayur & Buah',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=400&auto=format&fit=crop',
    stock: 8, sold: 3, originalPrice: 32000, rescuePrice: 13500,
    status: 'Draf', rating: 4.2, expiryTime: '20:00', expiryMinutes: 125,
  },
  {
    id: 4, name: 'Mangkuk Sayur Panggang Siap Saji', category: 'Makanan Siap Saji',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400&auto=format&fit=crop',
    stock: 0, sold: 20, originalPrice: 34500, rescuePrice: 15000,
    status: 'Habis Terjual', rating: 4.9, expiryTime: '17:00', expiryMinutes: 0,
  },
  {
    id: 5, name: 'Paket Susu Segar & Mentega', category: 'Produk Susu & Olahan',
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?q=80&w=400&auto=format&fit=crop',
    stock: 3, sold: 9, originalPrice: 40000, rescuePrice: 18000,
    status: 'Aktif', rating: 4.6, expiryTime: '21:00', expiryMinutes: 155,
  },
  {
    id: 6, name: 'Paket Donat Bagel Klasik', category: 'Roti & Kue',
    image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?q=80&w=400&auto=format&fit=crop',
    stock: 2, sold: 24, originalPrice: 38000, rescuePrice: 16000,
    status: 'Aktif', rating: 4.3, expiryTime: '18:30', expiryMinutes: 55,
  },
  {
    id: 7, name: 'Kebab Ayam Pedas Siap Saji', category: 'Makanan Siap Saji',
    image: 'https://images.unsplash.com/photo-1626804475297-4160aeceaaee?q=80&w=400&auto=format&fit=crop',
    stock: 5, sold: 7, originalPrice: 25000, rescuePrice: 10000,
    status: 'Aktif', rating: 4.7, expiryTime: '17:30', expiryMinutes: 30,
  },
  {
    id: 8, name: 'Kue Tart Buah Berry Campur', category: 'Roti & Kue',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=400&auto=format&fit=crop',
    stock: 2, sold: 5, originalPrice: 55000, rescuePrice: 25000,
    status: 'Aktif', rating: 4.9, expiryTime: '20:30', expiryMinutes: 145,
  },
  {
    id: 9, name: 'Mangkuk Salad Sayur Segar', category: 'Makanan Siap Saji',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400&auto=format&fit=crop',
    stock: 3, sold: 2, originalPrice: 30000, rescuePrice: 15000,
    status: 'Draf', rating: 4.1, expiryTime: '19:00', expiryMinutes: 100,
  },
  {
    id: 10, name: 'Roti Baget Duo Artisanal', category: 'Roti & Kue',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=400&auto=format&fit=crop',
    stock: 10, sold: 15, originalPrice: 20000, rescuePrice: 8000,
    status: 'Aktif', rating: 4.4, expiryTime: '18:00', expiryMinutes: 40,
  },
  {
    id: 11, name: 'Campuran Buah Tropis Segar', category: 'Sayur & Buah',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=400&auto=format&fit=crop',
    stock: 0, sold: 18, originalPrice: 35000, rescuePrice: 14000,
    status: 'Habis Terjual', rating: 4.6, expiryTime: '16:00', expiryMinutes: 0,
  },
  {
    id: 12, name: 'Keju Cheddar Blok Premium', category: 'Produk Susu & Olahan',
    image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?q=80&w=400&auto=format&fit=crop',
    stock: 7, sold: 4, originalPrice: 45000, rescuePrice: 20000,
    status: 'Aktif', rating: 4.5, expiryTime: '22:00', expiryMinutes: 200,
  },
]

// ─── Reusable Product Image with Fallback ──────────────────────────────────────
function ProductImage({
  src,
  alt,
  className,
}: {
  src: string
  alt: string
  className?: string
}) {
  const [error, setError] = useState(false)

  if (error || !src) {
    return (
      <div className={cn('w-full h-full bg-zinc-100 flex items-center justify-center text-zinc-400', className)}>
        <Leaf className="w-6 h-6 text-zinc-300" />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setError(true)}
      className={className}
    />
  )
}


const STATUS_TABS = ['Semua', 'Aktif', 'Draf', 'Habis Terjual']
const ITEMS_PER_PAGE = 8

// ─── Status Badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const config = {
    'Aktif': { dot: 'bg-[#00A36C]', text: 'text-[#00A36C]', bg: 'bg-emerald-50', label: 'Aktif' },
    'Draf':  { dot: 'bg-amber-500', text: 'text-amber-600', bg: 'bg-amber-50',   label: 'Draf' },
    'Habis Terjual': { dot: 'bg-zinc-400', text: 'text-zinc-500', bg: 'bg-zinc-100', label: 'Habis' },
  }[status] ?? { dot: 'bg-zinc-300', text: 'text-zinc-500', bg: 'bg-zinc-100', label: status }

  return (
    <span className={cn('inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full', config.bg, config.text)}>
      <span className={cn('w-1.5 h-1.5 rounded-full', config.dot)} />
      {config.label}
    </span>
  )
}

// ─── Expiry Indicator ─────────────────────────────────────────────────────────
function ExpiryBadge({ minutes, time }: { minutes: number; time: string }) {
  if (minutes === 0) return null
  const isUrgent = minutes < 60
  return (
    <span className={cn(
      'flex items-center gap-1 text-[10px] font-bold',
      isUrgent ? 'text-[#C05621]' : 'text-[#B45309]'
    )}>
      <Timer className="w-2.5 h-2.5" />
      {isUrgent ? `${minutes}m tersisa` : `Ambil sebelum ${time}`}
    </span>
  )
}

// ─── Preview Drawer ───────────────────────────────────────────────────────────
function PreviewDrawer({ product, onClose }: { product: typeof PRODUCTS[0]; onClose: () => void }) {
  const discount = Math.round(((product.originalPrice - product.rescuePrice) / product.originalPrice) * 100)
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        onClick={e => e.stopPropagation()}
        className="relative w-full max-w-lg bg-white rounded-t-3xl overflow-hidden shadow-2xl"
      >
        {/* Image */}
        <div className="h-48 overflow-hidden relative">
          <ProductImage src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 bg-black/40 rounded-full flex items-center justify-center text-white backdrop-blur-sm"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-3 left-3 flex gap-1.5">
            <StatusBadge status={product.status} />
            <span className="text-[9px] font-black bg-[#00A36C] text-white px-2 py-0.5 rounded-full">-{discount}%</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          <div>
            <p className="text-[10px] font-bold text-[#00A36C] uppercase tracking-widest mb-0.5">{product.category}</p>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-[#2D3748]">{product.name}</h3>
              <div className="flex items-center gap-1 text-[#D97706]">
                <Star className="w-3.5 h-3.5 fill-[#D97706]" />
                <span className="text-xs font-black text-zinc-700">{product.rating}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 divide-x divide-[#EAEAEA]">
            {[
              { label: 'Stok', value: String(product.stock) },
              { label: 'Terjual', value: String(product.sold) },
              { label: 'Rating', value: String(product.rating) },
            ].map(m => (
              <div key={m.label} className="text-center px-2">
                <p className="text-base font-black text-[#2D3748]">{m.value}</p>
                <p className="text-[10px] text-zinc-400">{m.label}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between bg-[#F8F9FA] rounded-xl p-3">
            <div>
              <p className="text-xs text-zinc-400 line-through">Rp {product.originalPrice.toLocaleString('id-ID')}</p>
              <p className="text-xl font-black text-[#00A36C]">Rp {product.rescuePrice.toLocaleString('id-ID')}</p>
            </div>
            <ExpiryBadge minutes={product.expiryMinutes} time={product.expiryTime} />
          </div>

          <Link
            to="/dashboard/mitra/new-listing"
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#00A36C] hover:bg-[#008f5e] text-white font-black text-sm transition-all"
            onClick={onClose}
          >
            <Edit2 className="w-4 h-4" /> Edit Item Ini
          </Link>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ─── Compact Horizontal Card ──────────────────────────────────────────────────
function ProductCard({
  product,
  onPreview,
}: {
  product: typeof PRODUCTS[0]
  onPreview: () => void
}) {
  const isInactive = product.status === 'Habis Terjual' || product.status === 'Draf'
  const discount = Math.round(((product.originalPrice - product.rescuePrice) / product.originalPrice) * 100)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className={cn(
        'bg-white border border-[#EAEAEA] rounded-2xl overflow-hidden flex flex-col transition-all',
        isInactive && 'opacity-55'
      )}
    >
      {/* ── Main row: thumbnail + details ── */}
      <div className="flex items-stretch gap-0">
        {/* Square thumbnail */}
        <div className="w-[88px] h-[88px] shrink-0 overflow-hidden relative">
          <ProductImage
            src={product.image}
            alt={product.name}
            className={cn(
              'w-full h-full object-cover',
              isInactive && 'grayscale'
            )}
          />
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0 px-3 py-2.5 flex flex-col justify-between">
          {/* Top: status + rating */}
          <div className="flex items-center justify-between gap-1 mb-1">
            <StatusBadge status={product.status} />
            <div className="flex items-center gap-0.5 shrink-0">
              <Star className="w-2.5 h-2.5 fill-[#D97706] text-[#D97706]" />
              <span className="text-[10px] font-black text-zinc-600">{product.rating}</span>
            </div>
          </div>

          {/* Category + Name */}
          <div>
            <p className="text-[9px] font-bold text-[#00A36C] uppercase tracking-wider leading-none mb-0.5">
              {product.category}
            </p>
            <p className="text-[13px] font-bold text-[#2D3748] leading-tight line-clamp-1">
              {product.name}
            </p>
          </div>

          {/* Metrics row */}
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] text-[#4A4A4A]">Stok: <strong>{product.stock}</strong></span>
            <span className="text-[#EAEAEA]">|</span>
            <span className="text-[10px] text-[#4A4A4A]">Terjual: <strong>{product.sold}</strong></span>
          </div>

          {/* Expiry + Price */}
          <div className="flex items-center justify-between mt-1">
            <ExpiryBadge minutes={product.expiryMinutes} time={product.expiryTime} />
            <div className="text-right">
              <p className="text-[8px] text-zinc-400 line-through leading-none">
                Rp {product.originalPrice.toLocaleString('id-ID')}
              </p>
              <p className="text-[12px] font-black text-[#00A36C] leading-tight">
                Rp {product.rescuePrice.toLocaleString('id-ID')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Action bar ── */}
      <div className="border-t border-[#F2F2F2] flex divide-x divide-[#F2F2F2]">
        {[
          { icon: Eye, label: 'Lihat', onClick: onPreview },
          { icon: StopCircle, label: 'Tutup', onClick: () => {} },
          { icon: RefreshCw, label: 'Rutin', onClick: () => {} },
          { icon: Edit2, label: 'Edit', onClick: () => {} },
        ].map(({ icon: Icon, label, onClick }) => (
          <button
            key={label}
            onClick={onClick}
            className={cn(
              'flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors cursor-pointer select-none text-[#64748B] hover:text-[#00A36C] hover:bg-[#F8F9FA] active:bg-[#F0F0F0]'
            )}
          >
            <Icon className="w-3.5 h-3.5 transition-colors" />
            <span className="text-[8px] font-semibold transition-colors">{label}</span>
          </button>
        ))}
      </div>
    </motion.div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function MitraFood() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('Semua')
  const [currentPage, setCurrentPage] = useState(1)
  const [previewItem, setPreviewItem] = useState<typeof PRODUCTS[0] | null>(null)

  const filtered = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      const matchTab = activeTab === 'Semua' || p.status === activeTab
      return matchSearch && matchTab
    })
  }, [searchQuery, activeTab])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const pageItems = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return filtered.slice(start, start + ITEMS_PER_PAGE)
  }, [filtered, currentPage])

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
    setCurrentPage(1)
  }

  const handleTab = (tab: string) => {
    setActiveTab(tab)
    setCurrentPage(1)
  }

  // Counts per tab
  const counts = useMemo(() => {
    const c: Record<string, number> = { 'Semua': PRODUCTS.length }
    PRODUCTS.forEach(p => { c[p.status] = (c[p.status] || 0) + 1 })
    return c
  }, [])

  return (
    <main className="flex-1 min-h-screen" style={{ backgroundColor: '#F8F9FA' }}>
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="max-w-lg mx-auto px-4 pt-4 pb-28 space-y-3"
      >
        {/* ── Header ── */}
        <motion.div variants={fadeUp} className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-black text-[#2D3748]">Manajemen Inventaris</h1>
              <p className="text-[11px] text-zinc-400 mt-0.5">Kelola item penyelamatan makanan Anda</p>
            </div>
            <Link
              to="/dashboard/mitra/new-listing"
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#00A36C] text-white text-[12px] font-black shadow-sm shadow-emerald-700/20 hover:bg-[#008f5e] transition-colors shrink-0 active:scale-95"
            >
              <Plus className="w-3.5 h-3.5" />
              Tambah
            </Link>
          </div>

          {/* ── Quick Stats Grid (Bento style) ── */}
          <div className="grid grid-cols-2 gap-2 mt-1">
            {[
              { label: 'Daftar Aktif', value: '12', icon: CheckCircle2, desc: 'Produk ditawarkan' },
              { label: 'Total Diselamatkan', value: '348', icon: HeartHandshake, desc: 'Porsi diselamatkan' },
              { label: 'Pendapatan', value: 'Rp 1.24jt', icon: DollarSign, desc: 'Estimasi nilai' },
              { label: 'Sampah Dihindari', value: '84 kg', icon: Leaf, desc: 'Potensi CO2 dicegah' },
            ].map(stat => (
              <div key={stat.label} className="bg-white border border-[#EAEAEA] rounded-2xl p-3 flex flex-col justify-between shadow-sm">
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider">{stat.label}</span>
                  <span className="w-6 h-6 rounded-lg bg-emerald-50 text-[#00A36C] flex items-center justify-center">
                    <stat.icon className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="mt-1">
                  <p className="text-base font-black text-[#2D3748] leading-none">{stat.value}</p>
                  <p className="text-[8px] text-zinc-400 mt-0.5">{stat.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Pill search bar */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Cari nama atau kategori…"
              value={searchQuery}
              onChange={handleSearch}
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#EAEAEA] rounded-full text-[12px] focus:outline-none focus:ring-2 focus:ring-[#00A36C]/30 focus:border-[#00A36C]/40 transition-all placeholder:text-zinc-400"
            />
          </div>

          {/* Status filter tabs */}
          <div className="flex gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
            {STATUS_TABS.map(tab => (
              <button
                key={tab}
                onClick={() => handleTab(tab)}
                className={cn(
                  'shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] font-bold transition-all cursor-pointer select-none',
                  activeTab === tab
                    ? 'bg-[#00A36C] text-white border border-transparent'
                    : 'bg-white border border-[#E2E8F0] text-[#4A5568] hover:border-zinc-300'
                )}
              >
                {tab}
                <span className={cn(
                  'text-[8px] font-black px-1 py-0.5 rounded-full transition-colors',
                  activeTab === tab ? 'bg-white/25 text-white' : 'bg-zinc-100 text-zinc-500'
                )}>
                  {counts[tab === 'Semua' ? 'Semua' : tab] ?? 0}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* ── Cards list ── */}
        <motion.div variants={fadeUp} className="space-y-2.5">
          <AnimatePresence mode="popLayout">
            {pageItems.length > 0 ? pageItems.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onPreview={() => setPreviewItem(product)}
              />
            )) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-16 flex flex-col items-center justify-center text-zinc-400 bg-white border border-[#EAEAEA] rounded-2xl border-dashed"
              >
                <Search className="w-10 h-10 mb-3 text-zinc-200" />
                <p className="text-sm font-semibold">Tidak ada item ditemukan</p>
                <p className="text-xs mt-0.5">Coba kata kunci atau filter lain</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── Pagination ── */}
        {totalPages > 1 && (
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="w-8 h-8 rounded-xl border border-[#EAEAEA] flex items-center justify-center text-zinc-500 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={cn(
                  'w-8 h-8 rounded-xl text-[11px] font-bold transition-all',
                  currentPage === i + 1
                    ? 'bg-[#00A36C] text-white'
                    : 'border border-[#EAEAEA] text-zinc-500 hover:bg-white'
                )}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="w-8 h-8 rounded-xl border border-[#EAEAEA] flex items-center justify-center text-zinc-500 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </motion.div>

      {/* ── Preview Drawer ── */}
      <AnimatePresence>
        {previewItem && (
          <PreviewDrawer product={previewItem} onClose={() => setPreviewItem(null)} />
        )}
      </AnimatePresence>
    </main>
  )
}
