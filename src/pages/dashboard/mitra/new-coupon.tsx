import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { stagger, fadeUp } from '@/lib/motion'
import { ArrowLeft, Upload, CheckCircle2, RefreshCw } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'

export default function MitraNewCoupon() {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [couponCode, setCouponCode] = useState('')
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed' | 'bogo' | 'custom'>('percentage')
  const [discountValue, setDiscountValue] = useState('')
  const [customPromo, setCustomPromo] = useState('')
  const [maxQuota, setMaxQuota] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [description, setDescription] = useState('')

  const generateCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let result = 'RESCUE'
    for (let i = 0; i < 4; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setCouponCode(result)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
      setTimeout(() => {
        navigate('/dashboard/mitra/coupons')
      }, 1500)
    }, 1000)
  }

  const DISCOUNT_TYPES = [
    { id: 'percentage', label: 'Persentase (%)' },
    { id: 'fixed', label: 'Potongan Harga (Rp)' },
    { id: 'bogo', label: 'Beli 1 Gratis 1' },
    { id: 'custom', label: 'Lainnya (Kustom)' },
  ] as const

  return (
    <main className="flex-1 p-6 lg:p-10 max-w-4xl mx-auto w-full pb-32 lg:pb-10">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
          <Link to="/dashboard/mitra/coupons" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-zinc-500 hover:text-[#00A36C] hover:bg-emerald-50 transition-colors shadow-sm">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-black text-[#2D3748]">Buat Kupon</h1>
            <p className="text-zinc-500 text-xs mt-0.5">Rancang diskon promosi baru untuk pelanggan Anda.</p>
          </div>
        </motion.div>

        {/* Form */}
        {isSuccess ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-12 rounded-[2rem] shadow-sm border border-emerald-100 flex flex-col items-center justify-center text-center space-y-4"
          >
            <div className="w-20 h-20 bg-emerald-50 text-[#00A36C] rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-black text-[#2D3748]">Kupon Dibuat!</h2>
            <p className="text-zinc-500 text-sm max-w-sm">Kode diskon baru Anda sudah aktif dan siap dibagikan kepada komunitas.</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Banner Upload */}
            <motion.div variants={fadeUp} className="bg-white p-6 rounded-[2rem] shadow-sm border border-zinc-100">
              <h3 className="text-sm font-bold text-zinc-700 uppercase tracking-wider mb-4">Gambar Spanduk Promo (Opsional)</h3>
              <div className="border-2 border-dashed border-zinc-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:bg-zinc-50 transition-colors cursor-pointer group">
                <div className="w-12 h-12 bg-emerald-50 text-[#00A36C] rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Upload className="w-6 h-6" />
                </div>
                <p className="font-bold text-zinc-700 text-sm mb-0.5">Klik untuk mengunggah atau seret dan lepas</p>
                <p className="text-xs text-zinc-500">Ukuran yang disarankan: 1200 x 600px (maks. 5MB)</p>
              </div>
            </motion.div>

            {/* Details */}
            <motion.div variants={fadeUp} className="bg-white p-6 rounded-[2rem] shadow-sm border border-zinc-100 space-y-6">
              <h3 className="text-base font-black text-[#2D3748] border-b border-zinc-50 pb-3">Pengaturan Diskon</h3>
              
              {/* Kode Kupon */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-600 uppercase tracking-wider block">Kode Kupon</label>
                <div className="flex gap-2.5">
                  <input 
                    type="text" 
                    required
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="CONTOH. RESCUE20" 
                    className="w-full px-4 py-3 rounded-xl border-none bg-[#F1F3F5] focus:bg-white focus:ring-2 focus:ring-[#00A36C]/20 focus:border-transparent transition-all outline-none font-mono font-bold tracking-widest uppercase text-emerald-800"
                  />
                  <button 
                    type="button"
                    onClick={generateCode}
                    className="px-5 rounded-xl border border-[#00A36C] bg-transparent text-[#00A36C] font-bold flex items-center gap-1.5 transition-all hover:bg-emerald-50 active:scale-95 cursor-pointer select-none shrink-0"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Buat
                  </button>
                </div>
              </div>

              {/* Tipe Diskon (Chips) */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-600 uppercase tracking-wider block">Tipe Diskon</label>
                <div className="grid grid-cols-2 gap-2">
                  {DISCOUNT_TYPES.map(type => {
                    const active = discountType === type.id
                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setDiscountType(type.id)}
                        className={cn(
                          "py-3 px-4 rounded-xl text-xs font-bold transition-all text-center select-none cursor-pointer border-2",
                          active
                            ? "bg-white border-[#00A36C] text-[#00A36C]"
                            : "bg-[#F1F3F5] border-transparent text-zinc-500 hover:bg-[#EAEAEA]"
                        )}
                      >
                        {type.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Dinamisasi Nilai Diskon / BOGO Info / Custom Promo */}
              <div className="overflow-hidden">
                <AnimatePresence mode="wait">
                  {(discountType === 'percentage' || discountType === 'fixed') && (
                    <motion.div
                      key="numeric-discount"
                      initial={{ opacity: 0, height: 0, y: -10 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-2"
                    >
                      <label className="text-xs font-bold text-zinc-600 uppercase tracking-wider block">Nilai Diskon</label>
                      <input 
                        type="number" 
                        required
                        min="1"
                        value={discountValue}
                        onChange={(e) => setDiscountValue(e.target.value)}
                        placeholder={discountType === 'percentage' ? "contoh. 20" : "contoh. 15000"} 
                        className="w-full px-4 py-3 rounded-xl border-none bg-[#F1F3F5] focus:bg-white focus:ring-2 focus:ring-[#00A36C]/20 focus:border-transparent transition-all outline-none"
                      />
                    </motion.div>
                  )}

                  {discountType === 'bogo' && (
                    <motion.div
                      key="bogo-discount"
                      initial={{ opacity: 0, height: 0, y: -10 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="p-4 bg-emerald-50/60 border border-emerald-100/80 rounded-2xl"
                    >
                      <p className="text-xs text-[#0B4A34] font-medium leading-relaxed">
                        Pelanggan akan otomatis mendapatkan 1 item tambahan secara gratis.
                      </p>
                    </motion.div>
                  )}

                  {discountType === 'custom' && (
                    <motion.div
                      key="custom-discount"
                      initial={{ opacity: 0, height: 0, y: -10 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-2"
                    >
                      <label className="text-xs font-bold text-zinc-600 uppercase tracking-wider block">Detail Hadiah / Promo</label>
                      <input 
                        type="text" 
                        required
                        value={customPromo}
                        onChange={(e) => setCustomPromo(e.target.value)}
                        placeholder="Contoh: Gratis Es Teh Manis, Hadiah Undian, dll." 
                        className="w-full px-4 py-3 rounded-xl border-none bg-[#F1F3F5] focus:bg-white focus:ring-2 focus:ring-[#00A36C]/20 focus:border-transparent transition-all outline-none"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Kuota Maksimal & Tanggal Kedaluwarsa */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-600 uppercase tracking-wider block">Kuota Maksimal Kupon</label>
                  <input 
                    type="number" 
                    required
                    min="1"
                    value={maxQuota}
                    onChange={(e) => setMaxQuota(e.target.value)}
                    placeholder="contoh. 100" 
                    className="w-full px-4 py-3 rounded-xl border-none bg-[#F1F3F5] focus:bg-white focus:ring-2 focus:ring-[#00A36C]/20 focus:border-transparent transition-all outline-none"
                  />
                  <p className="text-[10px] text-zinc-400 mt-1 leading-tight">Jumlah maksimal pembeli yang bisa menggunakan kupon ini.</p>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-600 uppercase tracking-wider block">Tanggal Kedaluwarsa</label>
                  <input 
                    type="date" 
                    required
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-none bg-[#F1F3F5] focus:bg-white focus:ring-2 focus:ring-[#00A36C]/20 focus:border-transparent transition-all outline-none text-zinc-700"
                  />
                </div>
              </div>

              {/* Deskripsi Promosi */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-600 uppercase tracking-wider block">Deskripsi Promosi</label>
                <textarea 
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Jelaskan secara singkat untuk apa kupon ini..." 
                  className="w-full px-4 py-3 rounded-xl border-none bg-[#F1F3F5] focus:bg-white focus:ring-2 focus:ring-[#00A36C]/20 focus:border-transparent transition-all outline-none resize-none"
                />
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-end pt-4">
              <Link 
                to="/dashboard/mitra/coupons"
                className="px-8 py-4 rounded-xl font-bold text-zinc-505 bg-white border border-zinc-200 hover:bg-[#F8F9FA] transition-colors text-center text-sm"
              >
                Batal
              </Link>
              <button 
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-4 rounded-xl font-bold text-white bg-[#00A36C] hover:bg-[#008f5e] active:scale-[0.98] transition-all shadow-lg shadow-emerald-700/10 flex items-center justify-center min-w-[200px] text-sm cursor-pointer select-none"
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  "Buat Kupon"
                )}
              </button>
            </motion.div>
          </form>
        )}
      </motion.div>
    </main>
  )
}
