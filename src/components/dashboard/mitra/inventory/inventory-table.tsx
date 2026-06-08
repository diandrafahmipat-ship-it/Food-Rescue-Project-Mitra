import { Edit2, Trash2, Check, HeartHandshake, TimerOff, ChevronLeft, ChevronRight, History, Leaf } from 'lucide-react'
import { motion } from 'motion/react'
import { fadeUp } from '@/lib/motion'
import { useStore } from '@/lib/store-context'

export function InventoryTable() {
  const { listings, activeBranchId, deleteListing, updateListing } = useStore()
  
  // Filter listings based on active branch selection
  const branchListings = listings.filter(l => l.branchId === activeBranchId)

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(val)
  }

  const handleRelist = (id: string) => {
    updateListing(id, { status: 'active', stock: 5 })
  }

  return (
    <motion.section variants={fadeUp} className="bg-white rounded-xl shadow-level-1 overflow-hidden border border-zinc-100">
      <div className="p-6 border-b border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-emerald-50 text-primary font-label-md rounded-lg text-sm font-semibold">Semua Item ({branchListings.length})</button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-caption text-outline text-xs">Urutkan:</span>
          <select className="border-none bg-surface-container-low rounded-lg text-sm font-label-md focus:ring-0 cursor-pointer p-2 font-semibold text-gray-700">
            <option>Terbaru Ditambahkan</option>
            <option>Tanggal Kedaluwarsa</option>
            <option>Harga: Rendah ke Tinggi</option>
          </select>
        </div>
      </div>
      
      {branchListings.length === 0 ? (
        <div className="p-12 text-center text-zinc-500 font-medium">
          Tidak ada item dalam inventaris cabang ini. Silakan tambah produk baru!
        </div>
      ) : (
        <>
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-surface-container-lowest text-outline font-label-md uppercase text-[11px] tracking-widest border-b border-zinc-100">
                  <th className="px-6 py-4">Detail Item</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Kuantitas</th>
                  <th className="px-6 py-4">Harga</th>
                  <th className="px-6 py-4 text-right">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {branchListings.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-50/50 transition-colors">
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-zinc-100 overflow-hidden flex-shrink-0 relative">
                          <img
                            src={item.image}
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
                        </div>
                        <div>
                          <p className="font-label-md text-on-surface font-semibold text-sm">{item.name}</p>
                          <p className="text-caption text-outline text-xs mt-0.5">Diselamatkan dari pembuangan</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      {item.status === 'active' && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-primary text-xs font-bold">
                          <Check className="w-3.5 h-3.5" />
                          Aktif
                        </span>
                      )}
                      {item.status === 'sold_out' && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-orange-100 text-[#783d01] text-xs font-bold">
                          <HeartHandshake className="w-3.5 h-3.5" />
                          Diselamatkan
                        </span>
                      )}
                      {item.status === 'expired' && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-red-100 text-error text-xs font-bold">
                          <TimerOff className="w-3.5 h-3.5" />
                          Kedaluwarsa
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-6">
                      <p className="font-label-md text-on-surface font-semibold text-sm">{item.stock} porsi</p>
                      <p className="text-caption text-xs mt-0.5 text-zinc-500">
                        {item.expiry}
                      </p>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-on-surface">{formatRupiah(item.discountPrice)}</span>
                        <span className="text-xs text-outline line-through">{formatRupiah(item.originalPrice)}</span>
                      </div>
                    </td>
                    <td className="px-6 py-6 text-right">
                      {item.status === 'sold_out' ? (
                        <button 
                          onClick={() => handleRelist(item.id)}
                          className="px-4 py-2 bg-emerald-50 text-primary font-label-md rounded-lg text-xs font-bold hover:bg-primary hover:text-white transition-all cursor-pointer"
                        >
                          Daftarkan Ulang
                        </button>
                      ) : (
                        <div className="flex justify-end gap-2">
                          <button 
                            onClick={() => deleteListing(item.id)}
                            className="p-2 text-zinc-400 hover:text-red-600 transition-colors cursor-pointer"
                            title="Hapus Produk"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden flex flex-col divide-y divide-zinc-100">
            {branchListings.map((item) => (
              <div key={item.id} className="p-4 flex flex-col gap-3">
                <div className="flex gap-3">
                  <div className="w-16 h-16 rounded-lg bg-zinc-100 overflow-hidden flex-shrink-0 relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const fallback = e.currentTarget.parentNode?.querySelector('.fallback-container');
                        if (fallback) fallback.classList.remove('hidden');
                      }}
                    />
                    <div className="fallback-container hidden absolute inset-0 bg-zinc-100 flex items-center justify-center text-zinc-400">
                      <Leaf className="w-6 h-6 text-zinc-300" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-label-md text-on-surface font-semibold text-sm line-clamp-1">{item.name}</h3>
                      {item.status === 'active' && (
                        <span className="shrink-0 px-2 py-0.5 rounded text-[10px] bg-emerald-100 text-primary font-bold uppercase">Aktif</span>
                      )}
                      {item.status === 'sold_out' && (
                        <span className="shrink-0 px-2 py-0.5 rounded text-[10px] bg-orange-100 text-[#783d01] font-bold uppercase">Diselamatkan</span>
                      )}
                      {item.status === 'expired' && (
                        <span className="shrink-0 px-2 py-0.5 rounded text-[10px] bg-red-100 text-error font-bold uppercase">Kedaluwarsa</span>
                      )}
                    </div>
                    <p className="text-caption text-outline text-xs line-clamp-1">Item Penyelamatan Makanan</p>
                    <div className="flex justify-between items-end mt-2">
                      <div className="flex flex-col">
                        <span className="font-label-md text-on-surface font-bold text-sm">
                          {formatRupiah(item.discountPrice)} <span className="text-xs text-outline line-through font-normal">{formatRupiah(item.originalPrice)}</span>
                        </span>
                        <span className="text-caption text-xs font-semibold mt-0.5">{item.stock} porsi</span>
                      </div>
                      {item.status === 'sold_out' ? (
                        <button 
                          onClick={() => handleRelist(item.id)}
                          className="px-3 py-1.5 bg-emerald-50 text-primary rounded-lg text-[11px] font-bold cursor-pointer"
                        >
                          Daftar Ulang
                        </button>
                      ) : (
                        <button 
                          onClick={() => deleteListing(item.id)}
                          className="p-1.5 text-zinc-400 hover:text-red-600 rounded-md cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      
      <div className="p-6 flex items-center justify-between border-t border-zinc-100 bg-surface-container-lowest">
        <p className="text-caption text-outline text-xs">Menampilkan {branchListings.length} item</p>
      </div>
    </motion.section>
  )
}
