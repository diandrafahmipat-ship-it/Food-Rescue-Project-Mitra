import { useState } from 'react'
import { motion } from 'motion/react'
import { stagger, fadeUp } from '@/lib/motion'
import { Store, Star, MapPin, Clock, ShieldCheck, Mail, Phone, Edit2, Plus, Trash2, Building2, ArrowLeft, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '@/lib/store-context'
import { cn } from '@/lib/utils'

export default function ProfileStore() {
  const { 
    businesses, 
    branches, 
    activeBusinessId, 
    activeBranchId, 
    addBranch, 
    updateBranch,
    setActiveBranchId 
  } = useStore()

  const activeBusiness = businesses.find(b => b.id === activeBusinessId) || businesses[0]
  const activeBusinessBranches = branches.filter(b => b.businessId === activeBusinessId)
  const activeBranch = branches.find(b => b.id === activeBranchId) || activeBusinessBranches[0] || branches[0]

  const [editingBranch, setEditingBranch] = useState<any>(null)
  const [isAddingBranch, setIsAddingBranch] = useState(false)

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    type: 'Cabang',
    address: '',
    phone: '',
    hours: 'Sen-Jum: 18:00 - 20:00, Sab-Min: 16:00 - 18:00',
    isDefault: false
  })

  const handleEditClick = (branch: any) => {
    setEditingBranch(branch)
    setFormData({
      name: branch.name,
      type: branch.type || 'Cabang',
      address: branch.address,
      phone: branch.phone,
      hours: branch.hours,
      isDefault: branch.id === activeBranchId
    })
    setIsAddingBranch(false)
  }

  const handleAddClick = () => {
    setIsAddingBranch(true)
    setEditingBranch(null)
    setFormData({
      name: '',
      type: 'Cabang',
      address: '',
      phone: '',
      hours: 'Sen-Jum: 18:00 - 20:00, Sab-Min: 16:00 - 18:00',
      isDefault: false
    })
  }

  const handleDeleteClick = (id: string) => {
    // Soft delete / not implemented for default, but we can filter from local context
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingBranch) {
      updateBranch(editingBranch.id, {
        name: formData.name,
        address: formData.address,
        phone: formData.phone,
        hours: formData.hours
      })
      setEditingBranch(null)
    } else if (isAddingBranch) {
      addBranch(activeBusinessId, formData.name, formData.address, formData.phone, formData.hours)
      setIsAddingBranch(false)
    }
  }

  return (
    <main className="flex-1 p-4 md:p-6 lg:p-10 max-w-[1200px] mx-auto w-full pb-24 lg:pb-10">
      <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="w-full space-y-8"
          >
            {/* Kembali ke Beranda button */}
            <motion.div variants={fadeUp} className="mb-2">
              <Link to="/dashboard/mitra" className="inline-flex items-center gap-2 text-sm font-semibold text-[#00A36C] hover:text-[#00A36C]/80 transition-colors">
                <ArrowLeft className="w-4 h-4" /> Kembali ke Dasbor Mitra
              </Link>
            </motion.div>

            {/* Header / Cover Image Area */}
            <motion.div variants={fadeUp} className="relative rounded-[2rem] overflow-hidden bg-white shadow-sm border border-zinc-100 group">
              <div className="h-48 md:h-64 w-full relative overflow-hidden bg-zinc-200">
                <img 
                  src={activeBusiness.banner} 
                  alt="Store Cover" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              </div>

              {/* Profile Info Overlay */}
              <div className="relative px-6 pb-8 md:px-10 flex flex-col md:flex-row items-center md:items-end gap-6 -mt-16 md:-mt-20">
                <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white overflow-hidden shadow-lg bg-white shrink-0">
                  <img 
                    src={activeBusiness.logo} 
                    alt="Store Logo" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-full"></div>
                </div>

                <div className="flex-1 text-center md:text-left space-y-2 mt-4 md:mt-0">
                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                    <h1 className="font-h1 text-3xl md:text-4xl text-zinc-900">{activeBusiness.name}</h1>
                    <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold w-fit mx-auto md:mx-0">
                      <ShieldCheck className="w-3 h-3" /> Mitra Terverifikasi
                    </span>
                  </div>
                  <p className="text-zinc-500 font-medium flex items-center justify-center md:justify-start gap-1">
                    <Store className="w-4 h-4" /> {activeBusiness.type}
                  </p>
                </div>

                <div className="flex gap-3 mt-4 md:mt-0 w-full md:w-auto justify-center">
                  <Link 
                    to="/dashboard/profile/store/edit"
                    className="bg-[#00A36C] hover:bg-[#00A36C]/90 text-white px-6 py-3 rounded-xl font-bold shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  >
                    Edit Profil
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Grid Layout for Details */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Store Details */}
              <motion.div variants={fadeUp} className="lg:col-span-1 space-y-8">
                <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-zinc-100 space-y-6">
                  <h3 className="font-h3 text-xl border-b border-zinc-100 pb-4">Detail Cabang Aktif</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-zinc-700">Location ({activeBranch.name})</p>
                        <p className="text-sm text-zinc-500">{activeBranch.address}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-zinc-700">Jam Operasional</p>
                        <p className="text-sm text-zinc-500">{activeBranch.hours}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-zinc-700">Contact Email</p>
                        <p className="text-sm text-zinc-500">hello@{activeBusiness.name.toLowerCase().replace(/\s+/g, '')}.com</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-zinc-700">Phone</p>
                        <p className="text-sm text-zinc-500">{activeBranch.phone}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Rating Card */}
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-[2rem] shadow-sm border border-emerald-100 flex flex-col items-center justify-center text-center">
                  <h3 className="font-bold text-emerald-900 mb-2">Penilaian Cabang Ini</h3>
                  <div className="flex items-end gap-2 mb-2">
                    <span className="text-5xl font-black text-emerald-700 tracking-tighter">4.9</span>
                    <span className="text-emerald-600/60 font-bold mb-1">/ 5</span>
                  </div>
                  <div className="flex gap-1 text-amber-400 mb-4">
                    <Star className="w-5 h-5 fill-current" />
                    <Star className="w-5 h-5 fill-current" />
                    <Star className="w-5 h-5 fill-current" />
                    <Star className="w-5 h-5 fill-current" />
                    <Star className="w-5 h-5 fill-current" />
                  </div>
                  <p className="text-sm text-emerald-700/80 font-medium">Berdasarkan ulasan penyelamat makanan terverifikasi</p>
                </div>
              </motion.div>

              {/* Right Column - Description & Highlights */}
              <motion.div variants={fadeUp} className="lg:col-span-2 space-y-8">
                <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-zinc-100">
                  <div className="flex justify-between items-center border-b border-zinc-100 pb-4 mb-6">
                    <h3 className="font-h3 text-xl">Tentang Toko</h3>
                  </div>
                  <p className="text-zinc-600 leading-relaxed">
                    {activeBusiness.description}
                  </p>

                  <div className="mt-8 pt-8 border-t border-zinc-100">
                    <h4 className="font-bold text-zinc-900 mb-4">Keunggulan Toko</h4>
                    <div className="flex flex-wrap gap-3">
                      <span className="px-4 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-sm font-medium text-zinc-700">🌱 100% Bahan Organik</span>
                      <span className="px-4 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-sm font-medium text-zinc-700">♻️ Kemasan Ramah Lingkungan</span>
                      <span className="px-4 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-sm font-medium text-zinc-700">🥖 Dipanggang Segar Setiap Hari</span>
                      <span className="px-4 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-sm font-medium text-zinc-700">☕ Kopi Panggang Lokal</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Cabang & Lokasi Section */}
            <motion.div variants={fadeUp} className="bg-white p-8 rounded-[2rem] shadow-sm border border-zinc-100 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-zinc-100 pb-4">
                <div>
                  <h3 className="font-h3 text-2xl text-zinc-900">Cabang & Lokasi Toko</h3>
                  <p className="text-sm text-zinc-500 mt-1">Kelola cabang toko dan lokasi pengambilan Anda masing-masing secara terpisah.</p>
                </div>
                {!isAddingBranch && !editingBranch && (
                  <button 
                    onClick={handleAddClick} 
                    className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#00A36C] text-white font-bold hover:bg-[#00A36C]/90 transition-all shadow-md text-sm cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Tambah Cabang
                  </button>
                )}
              </div>

              {/* Form Add or Edit */}
              {(isAddingBranch || editingBranch) ? (
                <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
                  <h4 className="font-bold text-lg text-zinc-800">
                    {editingBranch ? `Edit Cabang: ${editingBranch.name}` : 'Tambah Cabang Baru'}
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-zinc-700 block">Nama Cabang</label>
                      <input 
                        type="text" 
                        required 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Contoh: Cabang Baturraden" 
                        className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-[#00A36C] focus:border-transparent transition-all outline-none" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-zinc-700 block">Jenis Cabang</label>
                      <select 
                        required 
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-[#00A36C] focus:border-transparent transition-all outline-none"
                      >
                        <option value="Pusat">Pusat</option>
                        <option value="Cabang">Cabang</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-zinc-700 block">Alamat Jalan</label>
                      <input 
                        type="text" 
                        required 
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        placeholder="Jl. Sudirman No. 12" 
                        className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-[#00A36C] focus:border-transparent transition-all outline-none" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-zinc-700 block">Jam Operasional Cabang</label>
                      <input 
                        type="text" 
                        required 
                        value={formData.hours}
                        onChange={(e) => setFormData({ ...formData, hours: e.target.value })}
                        placeholder="Sen-Jum: 18:00 - 20:00" 
                        className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-[#00A36C] focus:border-transparent transition-all outline-none" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-zinc-700 block">Nomor Telepon Cabang</label>
                      <input 
                        type="tel" 
                        required 
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(022) 123-4567" 
                        className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-[#00A36C] focus:border-transparent transition-all outline-none" 
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 justify-end pt-4">
                    <button 
                      type="button" 
                      onClick={() => { setIsAddingBranch(false); setEditingBranch(null); }}
                      className="px-6 py-2.5 rounded-xl border border-zinc-200 text-zinc-600 font-bold hover:bg-zinc-50 transition-colors text-sm cursor-pointer"
                    >
                      Batal
                    </button>
                    <button 
                      type="submit" 
                      className="px-6 py-2.5 rounded-xl bg-[#00A36C] hover:bg-[#00A36C]/90 text-white font-bold transition-all text-sm cursor-pointer"
                    >
                      Simpan
                    </button>
                  </div>
                </form>
              ) : (
                /* Branch list */
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {activeBusinessBranches.map(branch => {
                    const isCurrentActive = branch.id === activeBranchId
                    return (
                      <div key={branch.id} className={cn(
                        "bg-zinc-50 p-6 rounded-2xl border relative overflow-hidden transition-all group",
                        isCurrentActive ? "border-[#00A36C] shadow-sm ring-1 ring-[#00A36C]" : "border-zinc-200 hover:shadow-sm"
                      )}>
                        <div className="absolute top-4 right-4 flex gap-2">
                          <button 
                            onClick={() => handleEditClick(branch)}
                            className="w-8 h-8 rounded-full bg-white text-zinc-600 flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-700 border border-zinc-100 transition-colors cursor-pointer"
                            title="Edit Cabang"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-start gap-4 mb-4">
                          <div className={cn(
                            "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0",
                            isCurrentActive ? "bg-emerald-100 text-emerald-600" : "bg-zinc-200 text-zinc-600"
                          )}>
                            {isCurrentActive ? <Store className="w-6 h-6" /> : <Building2 className="w-6 h-6" />}
                          </div>
                          <div>
                            <div className="flex items-center flex-wrap gap-2 mb-1">
                              <h4 className="font-bold text-lg text-zinc-800">{branch.name}</h4>
                              {isCurrentActive && (
                                <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] rounded-full font-bold uppercase tracking-wider">
                                  Aktif
                                </span>
                              )}
                            </div>
                            <p className="text-xs font-semibold text-zinc-500">{branch.name.includes('Pusat') ? 'Pusat' : 'Cabang'}</p>
                          </div>
                        </div>

                        <div className="space-y-2 p-3 bg-white rounded-xl border border-zinc-100 text-sm mb-4">
                          <div className="flex items-start gap-2 text-zinc-600">
                            <MapPin className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                            <p>{branch.address}</p>
                          </div>
                          <div className="flex items-center gap-2 text-zinc-600">
                            <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
                            <p>{branch.phone}</p>
                          </div>
                          <div className="flex items-center gap-2 text-zinc-600">
                            <Clock className="w-4 h-4 text-zinc-400 shrink-0" />
                            <p>{branch.hours}</p>
                          </div>
                        </div>

                        {!isCurrentActive && (
                          <button
                            onClick={() => setActiveBranchId(branch.id)}
                            className="w-full py-2 bg-white hover:bg-[#00A36C]/5 text-[#00A36C] font-bold border border-[#00A36C]/30 hover:border-[#00A36C] rounded-xl text-xs transition-all flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" /> Aktifkan Cabang Ini
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </motion.div>
          </motion.div>
        </main>
  )
}
