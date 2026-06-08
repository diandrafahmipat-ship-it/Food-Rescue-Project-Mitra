import React, { useState } from 'react'
import { motion } from 'motion/react'
import { stagger, fadeUp } from '@/lib/motion'
import { ArrowLeft, Upload, CheckCircle2, Save } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '@/lib/store-context'
import { cn } from '@/lib/utils'

export default function ProfileEditStore() {
  const navigate = useNavigate()
  const { businesses, activeBusinessId, updateBusiness } = useStore()
  const activeBusiness = businesses.find(b => b.id === activeBusinessId) || businesses[0]

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  // Bound state
  const [name, setName] = useState(activeBusiness.name)
  const [type, setType] = useState(activeBusiness.type)
  const [description, setDescription] = useState(activeBusiness.description)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Persist changes to global store state
    updateBusiness(activeBusiness.id, {
      name,
      type,
      description
    })

    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
      setTimeout(() => {
        navigate('/dashboard/profile/store')
      }, 1500)
    }, 800)
  }

  return (
    <main className="flex-1 p-6 lg:p-10 max-w-4xl mx-auto w-full pb-32 lg:pb-10">
      <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            {/* Header */}
            <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
              <Link to="/dashboard/profile/store" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-zinc-500 hover:text-[#00A36C] hover:bg-emerald-50 transition-colors shadow-sm">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="font-h2 text-[32px] text-on-surface">Edit Profil Toko</h1>
                <p className="text-zinc-500">Perbarui informasi publik dan detail penyelamatan toko Anda.</p>
              </div>
            </motion.div>

            {/* Form */}
            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-12 rounded-[2rem] shadow-sm border border-emerald-100 flex flex-col items-center justify-center text-center space-y-4"
              >
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold text-[#00A36C]">Profil Diperbarui!</h2>
                <p className="text-zinc-500 max-w-sm">Profil toko Anda telah berhasil diperbarui dan sekarang sudah aktif.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Images Upload */}
                <motion.div variants={fadeUp} className="bg-white p-8 rounded-[2rem] shadow-sm border border-zinc-100 space-y-6">
                  <h3 className="font-h3 text-xl">Gambar Toko</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="relative group">
                      <label className="text-sm font-bold text-zinc-700 block mb-2">Logo Toko</label>
                      <div className="relative border-2 border-dashed border-zinc-200 rounded-2xl overflow-hidden h-48 flex flex-col items-center justify-center text-center hover:bg-zinc-50 transition-colors">
                        <img 
                          src={activeBusiness.logo} 
                          alt="Current Logo" 
                          className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/35 transition-colors flex flex-col items-center justify-center text-white p-4">
                          <Upload className="w-6 h-6 mb-2" />
                          <span className="font-bold text-sm">Ganti Logo</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="relative group">
                      <label className="text-sm font-bold text-zinc-700 block mb-2">Foto Sampul</label>
                      <div className="relative border-2 border-dashed border-zinc-200 rounded-2xl overflow-hidden h-48 flex flex-col items-center justify-center text-center hover:bg-zinc-50 transition-colors">
                        <img 
                          src={activeBusiness.banner} 
                          alt="Current Banner" 
                          className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/35 transition-colors flex flex-col items-center justify-center text-white p-4">
                          <Upload className="w-6 h-6 mb-2" />
                          <span className="font-bold text-sm">Ganti Banner</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Basic Info */}
                <motion.div variants={fadeUp} className="bg-white p-8 rounded-[2rem] shadow-sm border border-zinc-100 space-y-6">
                  <h3 className="font-h3 text-xl">Informasi Dasar</h3>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-700 block">Nama Toko</label>
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-[#00A36C] focus:border-transparent transition-all outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-700 block">Kategori Toko</label>
                    <input 
                      type="text" 
                      required
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-[#00A36C] focus:border-transparent transition-all outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-700 block">Tentang Toko</label>
                    <textarea 
                      rows={5}
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-[#00A36C] focus:border-transparent transition-all outline-none resize-none"
                    />
                  </div>
                </motion.div>

                {/* Actions */}
                <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-end pt-4">
                  <Link 
                    to="/dashboard/profile/store"
                    className="px-8 py-4 rounded-xl font-bold text-zinc-600 bg-white border border-zinc-200 hover:bg-zinc-50 transition-colors text-center"
                  >
                    Batal
                  </Link>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-4 rounded-xl font-bold text-white bg-[#00A36C] hover:bg-[#00A36C]/90 transition-all shadow-lg flex items-center justify-center min-w-[200px] cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    ) : (
                      <>
                        <Save className="w-5 h-5 mr-2" /> Simpan Perubahan
                      </>
                    )}
                  </button>
                </motion.div>
              </form>
            )}
          </motion.div>
        </main>
  )
}
