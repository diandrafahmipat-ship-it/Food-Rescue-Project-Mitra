import { motion } from 'motion/react'
import { fadeUp } from '@/lib/motion'
import { Link } from 'react-router-dom'
import { Timer, Leaf } from 'lucide-react'
import { cn } from '@/lib/utils'

const URGENT_ITEMS = [
  {
    id: 1,
    name: 'Roti Sourdough Gandum',
    expiresIn: '45m',
    urgent: true,
    imgSrc: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=200&q=80&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Salad Quinoa Mangkuk',
    expiresIn: '1j 20m',
    urgent: false,
    imgSrc: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&q=80&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Kantong Buah Segar',
    expiresIn: '2j 05m',
    urgent: false,
    imgSrc: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=200&q=80&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Croissant Mentega',
    expiresIn: '3j 10m',
    urgent: false,
    imgSrc: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=200&q=80&auto=format&fit=crop',
  },
]

export function UrgentItems() {
  return (
    <motion.section variants={fadeUp} className="mb-3">
      <div className="flex items-center justify-between mb-2.5">
        <h3 className="text-[13px] font-black text-[#2D3748]">Item Mendesak</h3>
        <Link
          to="/dashboard/mitra/food"
          className="text-[11px] font-semibold text-[#00A36C] hover:underline"
        >
          Lihat Semua →
        </Link>
      </div>

      {/* Horizontal scroll carousel */}
      <div className="flex gap-2.5 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-none">
        {URGENT_ITEMS.map(item => (
          <div
            key={item.id}
            className="shrink-0 w-[90px] flex flex-col rounded-2xl overflow-hidden border border-[#EAEAEA] bg-white relative"
          >
            {/* Square image with floating pill badge */}
            <div className="w-full aspect-square overflow-hidden relative bg-zinc-100">
              <img
                src={item.imgSrc}
                alt={item.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const fallback = e.currentTarget.parentNode?.querySelector('.fallback-container');
                  if (fallback) fallback.classList.remove('hidden');
                }}
              />
              <div className="fallback-container hidden absolute inset-0 bg-zinc-100 flex items-center justify-center text-zinc-400">
                <Leaf className="w-5 h-5 text-zinc-300" />
              </div>

              {/* Subtle dark gradient at bottom for legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />

              {/* Floating pill badge — bottom-left, glassmorphism */}
              <div
                className={cn(
                  "absolute bottom-1.5 left-1.5 flex items-center gap-0.5 px-1.5 py-[3px] rounded-full shadow-md",
                  "backdrop-blur-md bg-white/80 border border-white/60"
                )}
              >
                <Timer
                  className={cn(
                    "w-2.5 h-2.5 shrink-0",
                    item.urgent ? "text-[#C05621]" : "text-[#B45309]"
                  )}
                />
                <span
                  className={cn(
                    "text-[9px] font-black leading-none",
                    item.urgent ? "text-[#C05621]" : "text-[#B45309]"
                  )}
                >
                  {item.expiresIn}
                </span>
              </div>
            </div>

            {/* Item name */}
            <p className="text-[9px] font-bold text-[#2D3748] px-2 pt-2 pb-2.5 leading-tight line-clamp-2">
              {item.name}
            </p>
          </div>
        ))}
      </div>
    </motion.section>
  )
}
