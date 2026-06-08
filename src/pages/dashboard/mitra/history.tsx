import { motion } from 'motion/react'
import { stagger } from '@/lib/motion'
import { HistoryHeader } from '@/components/dashboard/mitra/history/history-header'
import { HistoryTable } from '@/components/dashboard/mitra/history/history-table'

export default function MitraHistory() {
  return (
    <main className="flex-1 p-6 lg:p-10 max-w-6xl mx-auto space-y-8 w-full pb-24 lg:pb-10">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <HistoryHeader />
        <HistoryTable />
      </motion.div>
    </main>
  )
}
