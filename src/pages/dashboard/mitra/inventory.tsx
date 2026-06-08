import { motion } from 'motion/react'
import { stagger } from '@/lib/motion'
import { InventoryHeader } from '@/components/dashboard/mitra/inventory/inventory-header'
import { InventoryStats } from '@/components/dashboard/mitra/inventory/inventory-stats'
import { InventoryTable } from '@/components/dashboard/mitra/inventory/inventory-table'
import { InventoryPromo } from '@/components/dashboard/mitra/inventory/inventory-promo'

export default function MitraInventory() {
  return (
    <main className="flex-1 p-6 lg:p-10 max-w-6xl mx-auto space-y-8 w-full pb-24 lg:pb-10">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        <InventoryHeader />
        <InventoryStats />
        <InventoryTable />
        <InventoryPromo />
      </motion.div>
    </main>
  )
}
