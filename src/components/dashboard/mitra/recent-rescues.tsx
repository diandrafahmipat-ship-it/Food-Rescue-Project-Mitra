import { motion } from 'motion/react'
import { fadeUp } from '@/lib/motion'
import { CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'

const LATEST = {
  id: '#RE-9281',
  name: 'Paket Kue Ganda',
  customer: 'Alex Rivera',
  time: '12:45',
  status: 'Diambil',
  revenue: 'Rp 12.000',
  avatar: 'https://i.pravatar.cc/40?img=3',
}

export function RecentRescues() {
  return (
    <motion.section variants={fadeUp}>
      <div className="flex items-center justify-between mb-2.5">
        <h3 className="text-[13px] font-black text-[#2D3748]">Penyelamatan Terbaru</h3>
        <Link
          to="/dashboard/mitra/history"
          className="text-[11px] font-semibold text-[#00A36C] hover:underline"
        >
          Lihat Semua →
        </Link>
      </div>

      {/* Single latest rescue card */}
      <div className="bg-white border border-[#EAEAEA] rounded-2xl p-3.5 flex items-center gap-3">
        {/* Avatar */}
        <img
          src={LATEST.avatar}
          alt={LATEST.customer}
          className="w-10 h-10 rounded-full object-cover shrink-0 border border-[#EAEAEA]"
        />

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="text-[12px] font-bold text-[#2D3748] truncate">{LATEST.name}</p>
          <p className="text-[10px] text-zinc-400 mt-0.5">{LATEST.customer} · {LATEST.time}</p>
        </div>

        {/* Status + Revenue */}
        <div className="flex flex-col items-end gap-1 shrink-0">
          <span className="font-black text-[13px] text-[#00A36C]">{LATEST.revenue}</span>
          <span className="flex items-center gap-0.5 text-[9px] font-bold text-[#00A36C] bg-emerald-50 px-2 py-0.5 rounded-full">
            <CheckCircle2 className="w-2.5 h-2.5" />
            {LATEST.status}
          </span>
        </div>
      </div>
    </motion.section>
  )
}
