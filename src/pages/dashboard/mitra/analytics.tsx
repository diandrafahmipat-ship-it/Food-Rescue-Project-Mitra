import { motion } from 'motion/react'
import { stagger } from '@/lib/motion'
import { AnalyticsHeader } from '@/components/dashboard/mitra/analytics/analytics-header'
import { AnalyticsStats } from '@/components/dashboard/mitra/analytics/analytics-stats'
import { AnalyticsCharts } from '@/components/dashboard/mitra/analytics/analytics-charts'
import { AnalyticsDistributions } from '@/components/dashboard/mitra/analytics/analytics-distributions'
import { AnalyticsPromo } from '@/components/dashboard/mitra/analytics/analytics-promo'

export default function MitraAnalytics() {
  return (
    <main className="flex-1 p-6 lg:p-10 max-w-6xl mx-auto space-y-8 w-full pb-24 lg:pb-10">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <AnalyticsHeader />
        <AnalyticsStats />
        <AnalyticsCharts />
        <AnalyticsDistributions />
        <AnalyticsPromo />
      </motion.div>
    </main>
  )
}
