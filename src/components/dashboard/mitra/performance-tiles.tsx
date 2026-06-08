import { motion } from 'motion/react'
import { fadeUp } from '@/lib/motion'
import { Calendar, Download, TrendingUp, Leaf, Archive } from 'lucide-react'

export function PerformanceTiles() {
  return (
    <motion.section variants={fadeUp} className="mb-3">
      {/* Bento Grid */}
      <div className="grid grid-cols-2 gap-2.5">

        {/* ── Kotak 1: Pendapatan — Full width (col-span-2) ── */}
        <div className="col-span-2 rounded-2xl p-4 flex flex-col justify-between min-h-[110px]" style={{ background: 'linear-gradient(135deg, #0B4A34 0%, #0D5C42 100%)' }}>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-white/50 uppercase tracking-wider">
              Pendapatan Hari Ini
            </span>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1 text-[10px] text-white/40 hover:text-white/70 transition-colors">
                <Calendar className="w-3 h-3" />
                <span>24–30 Okt</span>
              </button>
              <button className="flex items-center gap-1 text-[10px] bg-white/10 hover:bg-white/20 text-white px-2 py-1 rounded-full transition-colors">
                <Download className="w-2.5 h-2.5" />
                <span>Laporan</span>
              </button>
            </div>
          </div>
          <div className="flex items-end justify-between mt-2">
            <span className="text-[26px] font-black text-white tracking-tight leading-none">
              Rp 1.284.500
            </span>
            <div className="flex items-center gap-1 bg-[#00A36C]/20 text-[#00A36C] px-2 py-1 rounded-full">
              <TrendingUp className="w-3 h-3" />
              <span className="text-[11px] font-black">+12.5%</span>
            </div>
          </div>
        </div>

        {/* ── Kotak 2: Item Diselamatkan — Kiri ── */}
        <div className="bg-white border border-[#EAEAEA] rounded-2xl p-4 flex flex-col justify-between min-h-[90px]">
          <div className="flex items-center justify-between">
            <div className="w-7 h-7 bg-amber-50 rounded-full flex items-center justify-center">
              <Leaf className="w-3.5 h-3.5 text-amber-500" />
            </div>
            <span className="text-[10px] font-bold text-[#00A36C] bg-emerald-50 px-2 py-0.5 rounded-full">+5</span>
          </div>
          <div className="mt-2">
            <p className="text-[26px] font-black text-[#1A3626] leading-none">42</p>
            <p className="text-[10px] text-zinc-400 font-medium mt-0.5">Item Diselamatkan</p>
          </div>
        </div>

        {/* ── Kotak 3: Daftar Aktif — Kanan ── */}
        <div className="bg-white border border-[#EAEAEA] rounded-2xl p-4 flex flex-col justify-between min-h-[90px]">
          <div className="flex items-center justify-between">
            <div className="w-7 h-7 bg-sky-50 rounded-full flex items-center justify-center">
              <Archive className="w-3.5 h-3.5 text-sky-500" />
            </div>
            <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">8 mendesak</span>
          </div>
          <div className="mt-2">
            <p className="text-[26px] font-black text-[#1A3626] leading-none">18</p>
            <p className="text-[10px] text-zinc-400 font-medium mt-0.5">Daftar Aktif</p>
          </div>
        </div>

      </div>
    </motion.section>
  )
}
