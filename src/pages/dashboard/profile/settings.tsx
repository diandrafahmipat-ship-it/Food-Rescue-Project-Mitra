import { motion } from 'motion/react'
import { stagger } from '@/lib/motion'
import { SettingsHeader } from '@/components/dashboard/profile/settings/settings-header'
import { SettingsForm } from '@/components/dashboard/profile/settings/settings-form'

export default function ProfileSettings() {
  return (
    <main className="flex-1 p-6 lg:p-10 max-w-4xl mx-auto w-full pb-24 lg:pb-10">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="w-full"
      >
        <SettingsHeader />
        <SettingsForm />
      </motion.div>
    </main>
  )
}
