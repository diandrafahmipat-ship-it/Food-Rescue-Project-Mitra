import { useState } from 'react'
import { motion } from 'motion/react'
import { fadeUp } from '@/lib/motion'
import {
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const data = [
  { name: 'Sen', revenue: 400 },
  { name: 'Sel', revenue: 600 },
  { name: 'Rab', revenue: 450 },
  { name: 'Kam', revenue: 800 },
  { name: 'Jum', revenue: 550 },
  { name: 'Sab', revenue: 900 },
  { name: 'Min', revenue: 750 },
]

interface CustomTooltipProps {
  active?: boolean
  payload?: Array<{ value: number }>
  label?: string
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1A3626] text-white text-[10px] font-bold px-2.5 py-1.5 rounded-xl shadow-lg">
        <p className="text-white/50 mb-0.5">{label}</p>
        <p className="text-[#00A36C]">Rp {payload[0].value.toLocaleString('id-ID')}</p>
      </div>
    )
  }
  return null
}

export function SalesTrendsChart() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <motion.section
      variants={fadeUp}
      className="bg-white border border-[#EAEAEA] rounded-2xl p-4 mb-3"
    >
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-[13px] font-black text-[#2D3748]">Tren Penjualan</h3>
          <p className="text-[10px] text-zinc-400">7 hari terakhir</p>
        </div>
        <select className="text-[10px] font-semibold text-zinc-500 bg-zinc-50 border border-[#EAEAEA] rounded-full px-2.5 py-1 outline-none cursor-pointer appearance-none">
          <option>Minggu Ini</option>
          <option>Bulan Lalu</option>
        </select>
      </div>

      {/* Sparkline — max 100px tall */}
      <div className="h-[100px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 4, right: 4, left: 4, bottom: 0 }}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <defs>
              <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00A36C" stopOpacity={0.18} />
                <stop offset="100%" stopColor="#00A36C" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#aaa', fontSize: 9, fontWeight: 600 }}
              dy={6}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ stroke: '#00A36C', strokeWidth: 1, strokeDasharray: '3 3' }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#00A36C"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#sparkGrad)"
              dot={false}
              activeDot={{ r: 4, fill: '#00A36C', stroke: '#fff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.section>
  )
}
