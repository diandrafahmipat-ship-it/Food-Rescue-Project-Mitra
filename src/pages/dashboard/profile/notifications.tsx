import { useState } from 'react'
import { motion } from 'motion/react'
import { stagger, fadeUp } from '@/lib/motion'
import { TopNav } from '@/components/layout/top-nav'
import { Sidebar } from '@/components/layout/sidebar'
import { MobileNav } from '@/components/layout/mobile-nav'
import { Bell, Lock, Save, Key, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

export default function ProfileNotifications() {
  const [activeTab, setActiveTab] = useState('notifikasi')
  const tabs = ['Notifikasi', 'Keamanan']

  return (
    <div className="flex min-h-screen bg-background font-sans text-foreground overflow-x-hidden selection:bg-primary/10">
      <Sidebar variant="profile" />
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen min-w-0">
        <TopNav variant="profile" />
        <main className="flex-1 p-6 lg:p-10 max-w-4xl mx-auto w-full pb-24 lg:pb-10">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="w-full space-y-6"
          >
            {/* Kembali ke Beranda button */}
            <motion.div variants={fadeUp} className="mb-2">
              <Link to="/dashboard/mitra" className="inline-flex items-center gap-2 text-sm font-semibold text-[#00A36C] hover:text-[#00A36C]/80 transition-colors">
                <ArrowLeft className="w-4 h-4" /> Kembali ke Dasbor Mitra
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="mb-6">
              <h1 className="font-h1 text-[40px] text-on-surface font-bold">Notifikasi & Keamanan</h1>
              <p className="text-body-lg text-zinc-500 mt-1">Kelola preferensi notifikasi email Anda dan pengaturan keamanan akun.</p>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-white rounded-2xl shadow-[0px_4px_20px_rgba(29,53,87,0.05)] overflow-hidden border border-zinc-100">
              <div className="flex border-b border-zinc-100 overflow-x-auto scrollbar-hide">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab.toLowerCase())}
                    className={`px-8 py-4 font-label-md text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      activeTab === tab.toLowerCase() 
                        ? 'text-primary border-b-2 border-primary' 
                        : 'text-zinc-500 hover:text-zinc-800'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="p-8">
                {activeTab === 'notifikasi' && (
                  <div className="space-y-6">
                    <h3 className="font-bold text-lg text-zinc-800 flex items-center gap-2">
                      <Bell className="w-5 h-5 text-zinc-600" /> Preferensi Notifikasi
                    </h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between py-2 border-b border-zinc-50 pb-4">
                        <div>
                          <p className="font-semibold text-sm text-zinc-800">Pembaruan Pesanan</p>
                          <p className="text-xs text-zinc-500">Dapatkan notifikasi ketika status pesanan penyelamatan makanan Anda berubah.</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked readOnly />
                          <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#00A36C]"></div>
                        </label>
                      </div>
                      <div className="flex items-center justify-between py-2 border-b border-zinc-50 pb-4">
                        <div>
                          <p className="font-semibold text-sm text-zinc-800">Penyelamatan Baru di Dekat Saya</p>
                          <p className="text-xs text-zinc-500">Ringkasan mingguan tentang peluang penyelamatan makanan baru.</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked readOnly />
                          <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#00A36C]"></div>
                        </label>
                      </div>
                      <div className="flex items-center justify-between py-2 pb-2">
                        <div>
                          <p className="font-semibold text-sm text-zinc-800">Laporan Dampak Bulanan</p>
                          <p className="text-xs text-zinc-500">Ringkasan bulanan dari pengurangan karbon dan penyelamatan Anda.</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" readOnly />
                          <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#00A36C]"></div>
                        </label>
                      </div>
                    </div>
                    
                    <div className="pt-6 border-t border-zinc-100 flex justify-end">
                      <button className="flex items-center gap-2 px-6 py-2.5 font-semibold text-sm text-white bg-[#00A36C] hover:bg-[#00A36C]/90 rounded-xl shadow-md active:scale-95 transition-all cursor-pointer">
                        Perbarui Preferensi
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'keamanan' && (
                  <div className="space-y-6">
                    <h3 className="font-bold text-lg text-zinc-800 flex items-center gap-2">
                      <Lock className="w-5 h-5 text-zinc-600" /> Keamanan Akun
                    </h3>
                    
                    <form className="space-y-4 max-w-md" onSubmit={(e) => e.preventDefault()}>
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-zinc-700">Kata Sandi Saat Ini</label>
                        <input 
                          type="password" 
                          placeholder="••••••••"
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm focus:ring-2 focus:ring-[#00A36C] focus:bg-white transition-all outline-none" 
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-zinc-700">Kata Sandi Baru</label>
                        <input 
                          type="password" 
                          placeholder="Minimal 8 karakter"
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm focus:ring-2 focus:ring-[#00A36C] focus:bg-white transition-all outline-none" 
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-zinc-700">Konfirmasi Kata Sandi Baru</label>
                        <input 
                          type="password" 
                          placeholder="Ulangi kata sandi baru"
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm focus:ring-2 focus:ring-[#00A36C] focus:bg-white transition-all outline-none" 
                        />
                      </div>
                      
                      <div className="pt-4 flex justify-start">
                        <button type="submit" className="flex items-center gap-2 px-6 py-2.5 font-semibold text-sm text-white bg-[#00A36C] hover:bg-[#00A36C]/90 rounded-xl shadow-md active:scale-95 transition-all cursor-pointer">
                          <Key className="w-4 h-4" /> Perbarui Kata Sandi
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </main>
        <MobileNav variant="profile" />
      </div>
    </div>
  )
}
