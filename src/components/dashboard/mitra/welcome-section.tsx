import { useState, useRef } from 'react'
import { motion } from 'motion/react'
import { ChevronDown, Check, Store } from 'lucide-react'
import { fadeUp } from '@/lib/motion'
import { useStore } from '@/lib/store-context'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

export function WelcomeSection() {
  const { businesses, branches, activeBusinessId, activeBranchId, setActiveBranchId } = useStore()
  const activeBusiness = businesses.find(b => b.id === activeBusinessId) || businesses[0]
  const activeBranch = branches.find(b => b.id === activeBranchId) || branches[0]
  const activeBusinessBranches = branches.filter(b => b.businessId === activeBusinessId)

  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  return (
    <motion.div variants={fadeUp} className="flex items-start justify-between gap-3 mb-4">
      <div className="min-w-0 flex-1">
        {/* Store name — compact */}
        <h1 className="text-[17px] font-black text-[#2D3748] leading-tight truncate">
          {activeBusiness.name}
        </h1>

        {/* Branch chip-dropdown inline */}
        <div className="relative mt-1 inline-block" ref={ref}>
          <button
            onClick={() => setOpen(v => !v)}
            className="flex items-center gap-1 text-xs font-semibold text-[#00A36C] bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100 hover:bg-emerald-100 transition-colors cursor-pointer select-none"
          >
            <Store className="w-2.5 h-2.5" />
            <span className="max-w-[120px] truncate">{activeBranch.name}</span>
            <ChevronDown className={cn("w-2.5 h-2.5 transition-transform", open && "rotate-180")} />
          </button>

          {open && (
            <div className="absolute top-full left-0 mt-1.5 w-52 bg-white border border-[#EAEAEA] rounded-2xl shadow-lg py-1.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
              <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest px-3 py-1.5">Pilih Cabang</p>
              {activeBusinessBranches.map(br => (
                <button
                  key={br.id}
                  onClick={() => { setActiveBranchId(br.id); setOpen(false) }}
                  className={cn(
                    "w-full text-left px-3 py-2 text-xs flex items-center justify-between transition-colors cursor-pointer",
                    br.id === activeBranchId
                      ? "text-[#00A36C] font-bold"
                      : "text-zinc-600 hover:bg-zinc-50"
                  )}
                >
                  {br.name}
                  {br.id === activeBranchId && <Check className="w-3 h-3" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Settings icon */}
      <Link
        to="/dashboard/profile/settings"
        className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-400 hover:text-[#00A36C] hover:bg-emerald-50 transition-colors shrink-0 mt-0.5"
        aria-label="Pengaturan"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
          <circle cx="12" cy="12" r="3"/>
        </svg>
      </Link>
    </motion.div>
  )
}
