import React from 'react'
import { 
  LayoutDashboard, 
  User,
  Plus,
  Store,
  History,
  ShoppingBag,
  Wallet,
  Ticket,
  Settings
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'

interface MobileNavProps {
  variant?: 'mitra' | 'profile'
}

export function MobileNav({ variant = 'mitra' }: MobileNavProps) {
  const isProfile = variant === 'profile'
  const location = useLocation()
  const path = location.pathname

  const profileLinks = [
    { name: 'Profil', icon: User, path: '/dashboard/profile' },
    { name: 'Toko', icon: Store, path: '/dashboard/profile/store' },
    { name: 'Dompet', icon: Wallet, path: '/dashboard/profile/wallet' },
    { name: 'Pengaturan', icon: Settings, path: '/dashboard/profile/settings' },
  ]

  const mitraLinks = [
    { name: 'Beranda', icon: LayoutDashboard, path: '/dashboard/mitra' },
    { name: 'Makanan', icon: ShoppingBag, path: '/dashboard/mitra/food' },
    { name: 'Kupon', icon: Ticket, path: '/dashboard/mitra/coupons' },
    { name: 'Riwayat', icon: History, path: '/dashboard/mitra/history' },
  ]

  const links = isProfile ? profileLinks : mitraLinks

  return (
    <nav className="fixed bottom-0 left-0 w-full z-40 flex items-center justify-around h-16 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-lg border-t border-zinc-100 dark:border-zinc-800 lg:hidden px-4 shadow-[0_-4px_24px_rgba(0,0,0,0.04)] select-none">
      {links.map((link, index) => {
        const isActive = path === link.path
        
        // Insert the Add button in the middle for Mitra page
        if (!isProfile && index === 2) {
          return (
            <React.Fragment key="add-button-group">
              <div className="-mt-8 mx-1 relative z-10 flex-shrink-0">
                <Link 
                  to="/dashboard/mitra/new-listing" 
                  className="w-12 h-12 bg-[#00A36C] hover:bg-[#00A36C]/90 text-white rounded-full shadow-lg shadow-emerald-600/20 flex items-center justify-center hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  title="Tambah Produk Baru"
                >
                  <Plus className="w-6 h-6" />
                </Link>
              </div>
              <Link 
                to={link.path}
                className={cn(
                  "flex flex-col items-center justify-center py-1 transition-all cursor-pointer", 
                  isActive ? "text-[#00A36C] scale-105" : "text-zinc-400 hover:text-zinc-600"
                )}
              >
                <link.icon className="w-5 h-5" />
                <span className={cn("font-epilogue text-[10px] mt-1 tracking-tight", isActive ? "font-bold" : "font-medium")}>
                  {link.name}
                </span>
              </Link>
            </React.Fragment>
          )
        }

        return (
          <Link 
            key={link.name}
            to={link.path}
            className={cn(
              "flex flex-col items-center justify-center py-1 transition-all cursor-pointer",
              isActive ? "text-[#00A36C] scale-105" : "text-zinc-400 hover:text-zinc-600 dark:text-zinc-500"
            )}
          >
            <link.icon className="w-5 h-5" />
            <span className={cn("font-epilogue text-[10px] mt-1 tracking-tight", isActive ? "font-bold" : "font-medium")}>
              {link.name}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}

