import { Search, Bell, HelpCircle, ShoppingCart, Settings, Leaf } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState, useRef, useEffect } from 'react'

interface TopNavProps {
  variant?: 'mitra' | 'profile'
  className?: string
}

import { Link } from 'react-router-dom'

export function TopNav({ variant = 'mitra', className }: TopNavProps) {
  const isProfile = variant === 'profile'
  const [isNotifOpen, setIsNotifOpen] = useState(false)
  const notifRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotifOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className={cn(
      "sticky top-0 z-40 flex items-center justify-between px-6 h-16 w-full shadow-sm font-epilogue border-b transition-colors",
      isProfile 
        ? "bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-gray-100 dark:border-slate-800" 
        : "bg-white dark:bg-zinc-950 dark:shadow-none border-zinc-100 dark:border-zinc-800",
      className
    )}>
      <div className="flex items-center w-full max-w-[1200px] mx-auto justify-between">
        <div className="flex items-center gap-4 min-w-0">
          <Link 
            to={isProfile ? "/dashboard/profile" : "/dashboard/mitra"} 
            className="text-lg sm:text-xl font-black tracking-tighter text-[#00A36C] flex items-center gap-2 shrink-0 select-none active:scale-95 transition-transform"
          >
            <Leaf className="w-6 h-6 text-[#00A36C] fill-[#00A36C]/10" />
            <span className="font-epilogue font-black text-xl text-emerald-800 dark:text-emerald-400">
              Food Rescue
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {!isProfile && (
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-outline" />
              <input
                className="pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-full text-sm focus:ring-2 focus:ring-primary w-64 transition-all"
                placeholder="Cari pesanan..."
                type="text"
              />
            </div>
          )}
          
          <div className={cn("flex items-center", isProfile ? "gap-4" : "gap-2")}>
            <div className="relative" ref={notifRef}>
              <button 
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className={cn("p-2 rounded-full transition-colors relative cursor-pointer", isProfile ? "text-gray-500 hover:bg-gray-50 dark:hover:bg-slate-800 active:scale-95" : "hover:bg-emerald-50")}
              >
                <Bell className={isProfile ? "w-6 h-6" : "w-6 h-6 text-emerald-800"} />
                {!isProfile && <span className="absolute top-2 right-2 w-2 h-2 bg-secondary-container rounded-full"></span>}
              </button>

              {isNotifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-zinc-900 rounded-2xl shadow-level-3 border border-zinc-100 dark:border-zinc-800 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="px-4 py-3 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center bg-zinc-50 dark:bg-zinc-800/50">
                    <span className="font-bold text-on-surface dark:text-white">Notifikasi</span>
                    <button className="text-xs text-primary hover:underline font-medium">Tandai semua dibaca</button>
                  </div>
                  <div className="max-h-[300px] overflow-y-auto">
                    <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 cursor-pointer transition-colors">
                      <div className="flex gap-3">
                        <div className="w-2 h-2 mt-1.5 bg-primary rounded-full shrink-0"></div>
                        <div>
                          <p className="text-sm text-zinc-800 dark:text-zinc-200"><span className="font-bold">Pesanan Baru:</span> 3x Artisan Sourdough Loaf</p>
                          <p className="text-xs text-zinc-500 mt-1">2 menit yang lalu</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 cursor-pointer transition-colors">
                      <div className="flex gap-3">
                        <div className="w-2 h-2 mt-1.5 bg-zinc-300 rounded-full shrink-0"></div>
                        <div>
                          <p className="text-sm text-zinc-800 dark:text-zinc-200">Makanan Anda hampir kedaluwarsa: <span className="font-medium text-amber-600">Organic Fruit Bag</span></p>
                          <p className="text-xs text-zinc-500 mt-1">1 jam yang lalu</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-2 bg-zinc-50 dark:bg-zinc-800/50 text-center">
                    <button className="text-sm text-zinc-600 dark:text-zinc-400 font-medium hover:text-[#00A36C] transition-colors cursor-pointer">
                      Lihat Semua
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button className={cn("p-2 rounded-full transition-colors hidden sm:block", isProfile ? "text-gray-500 hover:bg-gray-50 dark:hover:bg-slate-800 active:scale-95" : "hover:bg-emerald-50")}>
              {isProfile ? <ShoppingCart className="w-6 h-6" /> : <HelpCircle className="w-6 h-6 text-emerald-800" />}
            </button>
            <Link 
              to="/dashboard/profile/settings"
              className={cn(
                "p-2 rounded-full transition-colors active:scale-95 flex items-center justify-center",
                isProfile 
                  ? "text-gray-500 hover:bg-gray-50 dark:hover:bg-slate-800" 
                  : "sm:ml-2 sm:border-l sm:border-zinc-200 sm:pl-4 hover:bg-emerald-50"
              )}
              aria-label="Atur Profil & Pengaturan Toko"
              title="Atur Profil & Pengaturan Toko"
            >
              <Settings className={isProfile ? "w-6 h-6 text-gray-500" : "w-6 h-6 text-emerald-800 dark:text-emerald-400"} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
