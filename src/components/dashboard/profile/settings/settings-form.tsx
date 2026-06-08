import { Camera, Save, Home, Navigation, MapPin, Plus, Lock, Eye, EyeOff, Bell, Shield } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { fadeUp } from '@/lib/motion'
import { useState } from 'react'

export function SettingsForm() {
  const [activeTab, setActiveTab] = useState('profil')
  const tabs = ['Profil', 'Alamat', 'Notifikasi', 'Keamanan']

  // Password visibility states
  const [showCurrentPw, setShowCurrentPw] = useState(false)
  const [showNewPw, setShowNewPw] = useState(false)
  const [showConfirmPw, setShowConfirmPw] = useState(false)

  // Notification states
  const [notif1, setNotif1] = useState(true)
  const [notif2, setNotif2] = useState(true)
  const [notif3, setNotif3] = useState(false)

  // Address list state
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      label: 'Rumah',
      isDefault: true,
      address: '42 Sustainable Way, Eco Village, London, SW1A 1AA',
    }
  ])

  return (
    <motion.div 
      variants={fadeUp} 
      className="bg-white dark:bg-slate-900 rounded-3xl p-6 lg:p-8 border border-gray-100 dark:border-slate-800 shadow-level-1 overflow-hidden"
    >
      {/* Modern Segmented Control Tab Navigation */}
      <div className="flex justify-start mb-8 overflow-x-auto scrollbar-hide pb-2">
        <div className="flex gap-1 p-1 bg-gray-50 dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700/50">
          {tabs.map((tab) => {
            const key = tab.toLowerCase()
            const isActive = activeTab === key
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(key)}
                className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  isActive 
                    ? 'bg-[#00A36C] text-white shadow-md' 
                    : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </div>
      </div>

      {/* Tab Contents */}
      <div>
        <AnimatePresence mode="wait">
          {/* TAB 1: PROFIL */}
          {activeTab === 'profil' && (
            <motion.form 
              key="profil"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
              onSubmit={(e) => e.preventDefault()}
            >
              {/* Avatar Section */}
              <div className="flex items-center gap-6 bg-gray-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-gray-50 dark:border-slate-800">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-[#00A36C]/20 shadow-sm">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkzM1QkQvKj-3ngJ0-HJ9st8x8VSYf170m2z3qFrfwHGLrl80E1rcf7OsjKgHxuYdOFzeqqKcl4cB_hIgWNP95bYgeVfDNkqVXDWWxbJatqeEXUzB3fRlWZSXS8LaCKAHECS6KWv3eyRvbMDXZXm3phMLPVTjGMF-cajIc84gNtMY66dMQ-nalGzC4uzwWRjBPRJozt4SRxOl94j9zdC0j22SHd3enCwSdHqfGr0N024g9Dr_0ulML5Ja22egpesKcfQ8O3TSviiX6" 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button type="button" className="absolute bottom-0 right-0 w-7 h-7 bg-[#00A36C] text-white rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900 shadow-sm hover:scale-105 active:scale-95 transition-transform cursor-pointer">
                    <Camera className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div>
                  <h3 className="font-bold text-base text-gray-800 dark:text-white">Foto Profil</h3>
                  <p className="text-xs text-gray-400 mt-0.5">Format JPG, PNG maks 800KB</p>
                </div>
              </div>

              {/* Personal Details Form */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Nama Depan</label>
                  <input 
                    type="text" 
                    className="w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-3 text-sm focus:ring-2 focus:ring-[#00A36C]/20 focus:border-[#00A36C] transition-all outline-none" 
                    defaultValue="Alex" 
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Nama Belakang</label>
                  <input 
                    type="text" 
                    className="w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-3 text-sm focus:ring-2 focus:ring-[#00A36C]/20 focus:border-[#00A36C] transition-all outline-none" 
                    defaultValue="Rivers" 
                  />
                </div>
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Alamat Email</label>
                  <input 
                    type="email" 
                    className="w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800/50 p-3 text-sm text-gray-400 cursor-not-allowed outline-none" 
                    defaultValue="alex.rivers@eco-hero.com" 
                    disabled
                  />
                </div>
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Nomor Telepon</label>
                  <input 
                    type="tel" 
                    className="w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-3 text-sm focus:ring-2 focus:ring-[#00A36C]/20 focus:border-[#00A36C] transition-all outline-none" 
                    defaultValue="+44 7700 900077" 
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 border-t border-gray-100 dark:border-slate-800 flex justify-end gap-3">
                <button 
                  type="button" 
                  className="px-5 py-2.5 text-sm font-semibold text-gray-500 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-xl transition-all cursor-pointer"
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  className="flex items-center gap-2 px-6 py-2.5 font-semibold text-sm text-white bg-[#00A36C] hover:bg-[#00A36C]/90 rounded-xl shadow-md hover:shadow-lg active:scale-95 transition-all cursor-pointer"
                >
                  <Save className="w-4 h-4" /> Simpan Perubahan
                </button>
              </div>
            </motion.form>
          )}

          {/* TAB 2: ALAMAT */}
          {activeTab === 'alamat' && (
            <motion.div 
              key="alamat"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-base text-gray-800 dark:text-white">Alamat Pengiriman & Penjemputan</h3>
                  <p className="text-xs text-gray-400">Kelola lokasi utama Anda untuk koordinasi penyelamatan makanan.</p>
                </div>
                <button className="flex items-center gap-1 px-4 py-2 bg-[#00A36C]/10 text-[#00A36C] hover:bg-[#00A36C]/20 rounded-xl text-xs font-bold transition-all cursor-pointer">
                  <Plus className="w-3.5 h-3.5" /> Tambah Baru
                </button>
              </div>

              {/* Inline Address Cards */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 border border-gray-100 dark:border-slate-800 rounded-2xl overflow-hidden bg-gray-50 dark:bg-slate-800/20">
                <div className="md:col-span-6 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Home className="w-4 h-4 text-[#00A36C] fill-[#00A36C]/20" />
                      <span className="font-bold text-sm text-gray-800 dark:text-white">{addresses[0].label}</span>
                      <span className="text-[9px] bg-emerald-50 dark:bg-emerald-950 text-[#00A36C] px-2 py-0.5 rounded font-black uppercase">Utama</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      {addresses[0].address}
                    </p>
                  </div>
                  <div className="flex gap-4 pt-6">
                    <button className="text-xs font-bold text-gray-400 hover:text-red-500 transition-colors cursor-pointer">Hapus</button>
                    <button className="text-xs font-bold text-[#00A36C] hover:underline cursor-pointer">Edit Detail</button>
                  </div>
                </div>

                {/* Integrated Map */}
                <div className="md:col-span-6 relative min-h-[200px] bg-gray-100">
                  <img 
                    className="absolute inset-0 w-full h-full object-cover" 
                    alt="Map showing London" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9Efm9i3MyFwE_VQCPNhDhlGtODf0vNIBAexMghahtPODwjPvFv9aKkZ_rzA_kBearHyleMXslSLxLhap1_zIhCXg1i4scbK8RFfJQ7FnNuPZuM1G7Q0wAykUuVKMWfACJtpUdctZxmD-utmutY-Kg-QpSKGRaKRwf2EB-IRgGuzPl9aWFxBfwH7P5kOUy8MVyw3YDfWWG8gYBDvCZX284ChHE1iyNyMvJnQ-ldot-RrCk9rL56_OioIbl3Lpneng_QypAB7suProH"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-50/80 dark:from-slate-900/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 right-3 bg-white dark:bg-slate-900 px-3 py-1.5 rounded-lg shadow-md flex items-center gap-1.5 text-[10px] font-bold">
                    <Navigation className="w-3.5 h-3.5 text-[#00A36C]" />
                    <span>Lokasi Terverifikasi</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: NOTIFIKASI */}
          {activeTab === 'notifikasi' && (
            <motion.div 
              key="notifikasi"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div>
                <h3 className="font-bold text-base text-gray-800 dark:text-white">Preferensi Notifikasi</h3>
                <p className="text-xs text-gray-400">Atur bagaimana kami menghubungi Anda mengenai pembaruan penting.</p>
              </div>

              <div className="space-y-4 divide-y divide-gray-100 dark:divide-slate-800">
                {/* Toggle 1 */}
                <div className="flex items-center justify-between py-3">
                  <div className="space-y-0.5">
                    <p className="font-bold text-sm text-gray-800 dark:text-white">Pembaruan Pesanan</p>
                    <p className="text-xs text-gray-400">Dapatkan notifikasi instan saat status pesanan atau klaim berubah.</p>
                  </div>
                  <button 
                    onClick={() => setNotif1(!notif1)}
                    className={`w-11 h-6 rounded-full relative transition-colors duration-200 cursor-pointer ${notif1 ? 'bg-[#00A36C]' : 'bg-gray-200 dark:bg-slate-700'}`}
                  >
                    <span className={`absolute top-[2px] left-[2px] w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${notif1 ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>

                {/* Toggle 2 */}
                <div className="flex items-center justify-between py-3 pt-4">
                  <div className="space-y-0.5">
                    <p className="font-bold text-sm text-gray-800 dark:text-white">Penyelamatan Baru di Sekat Saya</p>
                    <p className="text-xs text-gray-400">Ringkasan mingguan peluang penyelamatan makanan di wilayah Anda.</p>
                  </div>
                  <button 
                    onClick={() => setNotif2(!notif2)}
                    className={`w-11 h-6 rounded-full relative transition-colors duration-200 cursor-pointer ${notif2 ? 'bg-[#00A36C]' : 'bg-gray-200 dark:bg-slate-700'}`}
                  >
                    <span className={`absolute top-[2px] left-[2px] w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${notif2 ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>

                {/* Toggle 3 */}
                <div className="flex items-center justify-between py-3 pt-4">
                  <div className="space-y-0.5">
                    <p className="font-bold text-sm text-gray-800 dark:text-white">Laporan Dampak Lingkungan</p>
                    <p className="text-xs text-gray-400">Ringkasan bulanan dari karbon yang diselamatkan dan kontribusi Anda.</p>
                  </div>
                  <button 
                    onClick={() => setNotif3(!notif3)}
                    className={`w-11 h-6 rounded-full relative transition-colors duration-200 cursor-pointer ${notif3 ? 'bg-[#00A36C]' : 'bg-gray-200 dark:bg-slate-700'}`}
                  >
                    <span className={`absolute top-[2px] left-[2px] w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${notif3 ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100 dark:border-slate-800 flex justify-end">
                <button className="px-6 py-2.5 font-semibold text-sm text-white bg-[#00A36C] hover:bg-[#00A36C]/90 rounded-xl shadow-md hover:shadow-lg active:scale-95 transition-all cursor-pointer">
                  Simpan Preferensi
                </button>
              </div>
            </motion.div>
          )}

          {/* TAB 4: KEAMANAN */}
          {activeTab === 'keamanan' && (
            <motion.form 
              key="keamanan"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
              onSubmit={(e) => e.preventDefault()}
            >
              <div>
                <h3 className="font-bold text-base text-gray-800 dark:text-white">Ubah Kata Sandi</h3>
                <p className="text-xs text-gray-400">Perbarui kata sandi Anda secara berkala demi keamanan akun.</p>
              </div>

              <div className="space-y-5 max-w-lg">
                {/* Input 1 */}
                <div className="flex flex-col gap-1.5 relative">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Kata Sandi Saat Ini</label>
                  <div className="relative">
                    <input 
                      type={showCurrentPw ? "text" : "password"} 
                      className="w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-3 pr-10 text-sm focus:ring-2 focus:ring-[#00A36C]/20 focus:border-[#00A36C] transition-all outline-none" 
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowCurrentPw(!showCurrentPw)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                    >
                      {showCurrentPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Input 2 */}
                <div className="flex flex-col gap-1.5 relative">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Kata Sandi Baru</label>
                  <div className="relative">
                    <input 
                      type={showNewPw ? "text" : "password"} 
                      className="w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-3 pr-10 text-sm focus:ring-2 focus:ring-[#00A36C]/20 focus:border-[#00A36C] transition-all outline-none" 
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowNewPw(!showNewPw)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                    >
                      {showNewPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Input 3 */}
                <div className="flex flex-col gap-1.5 relative">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Konfirmasi Kata Sandi Baru</label>
                  <div className="relative">
                    <input 
                      type={showConfirmPw ? "text" : "password"} 
                      className="w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-3 pr-10 text-sm focus:ring-2 focus:ring-[#00A36C]/20 focus:border-[#00A36C] transition-all outline-none" 
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowConfirmPw(!showConfirmPw)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                    >
                      {showConfirmPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100 dark:border-slate-800 flex justify-end">
                <button type="submit" className="flex items-center gap-2 px-6 py-2.5 font-semibold text-sm text-white bg-[#00A36C] hover:bg-[#00A36C]/90 rounded-xl shadow-md hover:shadow-lg active:scale-95 transition-all cursor-pointer">
                  <Lock className="w-4 h-4" /> Perbarui Kata Sandi
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
