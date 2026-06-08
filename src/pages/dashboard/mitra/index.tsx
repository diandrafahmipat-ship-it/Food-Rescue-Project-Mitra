import { motion } from 'motion/react'
import { stagger } from '@/lib/motion'
import { WelcomeSection } from '@/components/dashboard/mitra/welcome-section'
import { PerformanceTiles } from '@/components/dashboard/mitra/performance-tiles'
import { SalesTrendsChart } from '@/components/dashboard/mitra/sales-trends-chart'
import { UrgentItems } from '@/components/dashboard/mitra/urgent-items'
import { RecentRescues } from '@/components/dashboard/mitra/recent-rescues'

export default function MitraDashboard() {
  return (
    <main
      className="flex-1 overflow-y-auto"
      style={{ backgroundColor: '#FAFAFA' }}
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="max-w-lg mx-auto px-4 pt-4 pb-28"
      >
        {/* 1. Compact header — store name + branch chip + settings icon */}
        <WelcomeSection />

        {/* 2. Bento grid stats — dark revenue tile + 2 mini metric tiles */}
        <PerformanceTiles />

        {/* 3. Sparkline sales chart — max 100px tall */}
        <SalesTrendsChart />

        {/* 4. Horizontal carousel — urgent items */}
        <UrgentItems />

        {/* 5. Latest rescue — single condensed card */}
        <RecentRescues />
      </motion.div>
    </main>
  )
}
