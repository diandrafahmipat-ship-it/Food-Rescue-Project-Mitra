import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { stagger, fadeUp } from '@/lib/motion'
import { EcoImpact } from '@/components/dashboard/profile/eco-impact'
import { Badges } from '@/components/dashboard/profile/badges'
import { ArrowLeft, LogOut } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

export default function ProfileDashboard() {
  const navigate = useNavigate()
  const [greeting, setGreeting] = useState("Selamat datang kembali, Alex. Kontribusi Anda membawa perubahan besar hari ini.")

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) {
      setGreeting("Selamat pagi, Alex. Siap menyelamatkan makanan hari ini?")
    } else if (hour < 18) {
      setGreeting("Selamat siang, Alex. Kontribusi Anda membawa perubahan besar hari ini.")
    } else {
      setGreeting("Selamat malam, Alex. Terima kasih atas dukungan Anda untuk komunitas.")
    }
  }, [])

  const handleLogout = () => {
    navigate('/login')
  }

  return (
    <main className="flex-1 p-6 lg:p-10 max-w-6xl mx-auto space-y-8 w-full pb-24 lg:pb-10">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="space-y-8 w-full"
      >
        <motion.header variants={fadeUp} className="space-y-6">
          <Link to="/dashboard/mitra" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 dark:text-emerald-400 hover:text-[#00A36C] transition-colors">
            <ArrowLeft className="w-4 h-4" /> Kembali ke Dasbor Mitra
          </Link>
          
          {/* Profile Card Header */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 lg:p-8 border border-gray-100 dark:border-slate-800 shadow-level-1 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              {/* Foto Profil */}
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#00A36C]/20 shadow-md">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkzM1QkQvKj-3ngJ0-HJ9st8x8VSYf170m2z3qFrfwHGLrl80E1rcf7OsjKgHxuYdOFzeqqKcl4cB_hIgWNP95bYgeVfDNkqVXDWWxbJatqeEXUzB3fRlWZSXS8LaCKAHECS6KWv3eyRvbMDXZXm3phMLPVTjGMF-cajIc84gNtMY66dMQ-nalGzC4uzwWRjBPRJozt4SRxOl94j9zdC0j22SHd3enCwSdHqfGr0N024g9Dr_0ulML5Ja22egpesKcfQ8O3TSviiX6" 
                  alt="Alex Rivers" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Nama & Status */}
              <div className="text-center sm:text-left space-y-1">
                <h1 className="font-h1 text-[#00A36C] text-3xl font-extrabold">Alex Rivers</h1>
                <p className="text-sm font-semibold text-[#00A36C] bg-emerald-50 dark:bg-emerald-950/30 px-3 py-1 rounded-full inline-block">
                  🛡️ Pahlawan Lokal - Level 4
                </p>
                <p className="text-xs text-gray-400 block mt-1">Mitra Aktif Sejak 2024</p>
              </div>
            </div>
            
            {/* Button Edit ke Settings */}
            <Link 
              to="/dashboard/profile/settings" 
              className="flex items-center gap-2 text-white bg-[#00A36C] hover:bg-[#00A36C]/90 px-6 py-3 rounded-xl transition-all font-semibold text-sm shadow-md active:scale-95 cursor-pointer"
            >
              Edit Profil & Pengaturan
            </Link>
          </div>
        </motion.header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full">
          <EcoImpact />
          <Badges />
        </div>

        {/* Tombol Keluar Akun */}
        <motion.div variants={fadeUp} className="w-full pt-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 border border-[#E53E3E] text-[#E53E3E] hover:bg-red-50 dark:hover:bg-red-950/20 py-3.5 px-4 rounded-lg font-semibold text-sm transition-all active:scale-[0.98] cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
            <span>Keluar Akun</span>
          </button>
        </motion.div>
      </motion.div>
    </main>
  )
}
