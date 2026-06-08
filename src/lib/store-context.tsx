import React, { createContext, useContext, useState, useEffect } from 'react'

export interface Business {
  id: string
  name: string
  type: string
  logo: string
  banner: string
  description: string
}

export interface Branch {
  id: string
  businessId: string
  name: string
  address: string
  phone: string
  hours: string
  status: 'active' | 'inactive'
}

export interface Listing {
  id: string
  branchId: string
  name: string
  originalPrice: number
  discountPrice: number
  stock: number
  expiry: string
  image: string
  status: 'active' | 'sold_out' | 'expired'
}

export interface Order {
  id: string
  branchId: string
  itemName: string
  quantity: number
  totalPrice: number
  status: 'completed' | 'claimed' | 'cancelled'
  time: string
  buyerName: string
}

interface StoreContextType {
  businesses: Business[]
  branches: Branch[]
  listings: Listing[]
  orders: Order[]
  activeBusinessId: string
  activeBranchId: string
  setActiveBusinessId: (id: string) => void
  setActiveBranchId: (id: string) => void
  addBusiness: (name: string, type: string, logo?: string, banner?: string, description?: string) => string
  updateBusiness: (id: string, data: Partial<Business>) => void
  addBranch: (businessId: string, name: string, address: string, phone: string, hours: string) => string
  updateBranch: (id: string, data: Partial<Branch>) => void
  addListing: (listing: Omit<Listing, 'id' | 'branchId'>) => void
  updateListing: (id: string, data: Partial<Listing>) => void
  deleteListing: (id: string) => void
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

const DEFAULT_BUSINESSES: Business[] = [
  {
    id: 'b1',
    name: 'Toko Roti Gendis Sari',
    type: 'Toko Roti & Kue',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkzM1QkQvKj-3ngJ0-HJ9st8x8VSYf170m2z3qFrfwHGLrl80E1rcf7OsjKgHxuYdOFzeqqKcl4cB_hIgWNP95bYgeVfDNkqVXDWWxbJatqeEXUzB3fRlWZSXS8LaCKAHECS6KWv3eyRvbMDXZXm3phMLPVTjGMF-cajIc84gNtMY66dMQ-nalGzC4uzwWRjBPRJozt4SRxOl94j9zdC0j22SHd3enCwSdHqfGr0N024g9Dr_0ulML5Ja22egpesKcfQ8O3TSviiX6',
    banner: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    description: 'Menyediakan roti organik segar dan kue-kue artisanal yang dibuat dengan bahan alami setiap harinya.'
  },
  {
    id: 'b2',
    name: 'Pasar Sayur Segar Purwokerto',
    type: 'Toko Sayur & Buah',
    logo: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=120&h=120&q=80',
    banner: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=800&q=80',
    description: 'Menyajikan salad mangkuk segar, jus detoks dingin, dan makanan sehat berbahan organik lokal.'
  }
]

const DEFAULT_BRANCHES: Branch[] = [
  {
    id: 'br1',
    businessId: 'b1',
    name: 'Pusat (Purwokerto)',
    address: 'Jl. Jenderal Sudirman No. 12, Purwokerto, Jawa Tengah 53116',
    phone: '0812-3456-7890',
    hours: '08:00 - 20:00',
    status: 'active'
  },
  {
    id: 'br2',
    businessId: 'b1',
    name: 'Cabang Baturraden',
    address: 'Jl. Raya Baturraden No. 45, Banyumas, Jawa Tengah 53151',
    phone: '0812-9876-5432',
    hours: '09:00 - 21:00',
    status: 'active'
  },
  {
    id: 'br3',
    businessId: 'b2',
    name: 'Cabang Purbalingga',
    address: 'Jl. Ahmad Yani No. 89, Purbalingga, Jawa Tengah 53312',
    phone: '0857-4444-8888',
    hours: '10:00 - 22:00',
    status: 'active'
  }
]

const DEFAULT_LISTINGS: Listing[] = [
  {
    id: 'l1',
    branchId: 'br1',
    name: 'Roti Gandum Utuh (Sourdough) Organik',
    originalPrice: 50000,
    discountPrice: 25000,
    stock: 3,
    expiry: 'Hari ini, 19:00',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=500&q=80',
    status: 'active'
  },
  {
    id: 'l2',
    branchId: 'br1',
    name: 'Paket Roti Croissant Cokelat',
    originalPrice: 30000,
    discountPrice: 15000,
    stock: 5,
    expiry: 'Hari ini, 20:00',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=500&q=80',
    status: 'active'
  },
  {
    id: 'l3',
    branchId: 'br2',
    name: 'Paket Bagel Gandum Kombinasi',
    originalPrice: 40000,
    discountPrice: 20000,
    stock: 4,
    expiry: 'Hari ini, 18:30',
    image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=500&q=80',
    status: 'active'
  },
  {
    id: 'l4',
    branchId: 'br3',
    name: 'Mangkuk Salad Caesar Premium',
    originalPrice: 60000,
    discountPrice: 30000,
    stock: 2,
    expiry: 'Hari ini, 21:00',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80',
    status: 'active'
  }
]

const DEFAULT_ORDERS: Order[] = [
  {
    id: 'ord1',
    branchId: 'br1',
    itemName: 'Roti Gandum Utuh (Sourdough) Organik',
    quantity: 1,
    totalPrice: 25000,
    status: 'claimed',
    time: '14:32',
    buyerName: 'Siti Rahma'
  },
  {
    id: 'ord2',
    branchId: 'br1',
    itemName: 'Paket Roti Croissant Cokelat',
    quantity: 2,
    totalPrice: 30000,
    status: 'completed',
    time: '11:15',
    buyerName: 'Budi Santoso'
  },
  {
    id: 'ord3',
    branchId: 'br2',
    itemName: 'Paket Bagel Gandum Kombinasi',
    quantity: 1,
    totalPrice: 20000,
    status: 'cancelled',
    time: '09:40',
    buyerName: 'Sari Wijaya'
  },
  {
    id: 'ord4',
    branchId: 'br3',
    itemName: 'Mangkuk Salad Caesar Premium',
    quantity: 1,
    totalPrice: 30000,
    status: 'claimed',
    time: '12:05',
    buyerName: 'Ahmad Fauzi'
  }
]

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [businesses, setBusinesses] = useState<Business[]>(() => {
    const data = localStorage.getItem('fr_businesses')
    return data ? JSON.parse(data) : DEFAULT_BUSINESSES
  })

  const [branches, setBranches] = useState<Branch[]>(() => {
    const data = localStorage.getItem('fr_branches')
    return data ? JSON.parse(data) : DEFAULT_BRANCHES
  })

  const [listings, setListings] = useState<Listing[]>(() => {
    const data = localStorage.getItem('fr_listings')
    return data ? JSON.parse(data) : DEFAULT_LISTINGS
  })

  const [orders, setOrders] = useState<Order[]>(() => {
    const data = localStorage.getItem('fr_orders')
    return data ? JSON.parse(data) : DEFAULT_ORDERS
  })

  const [activeBusinessId, setActiveBusinessId] = useState<string>(() => {
    return localStorage.getItem('fr_active_business_id') || 'b1'
  })

  const [activeBranchId, setActiveBranchId] = useState<string>(() => {
    return localStorage.getItem('fr_active_branch_id') || 'br1'
  })

  useEffect(() => {
    localStorage.setItem('fr_businesses', JSON.stringify(businesses))
  }, [businesses])

  useEffect(() => {
    localStorage.setItem('fr_branches', JSON.stringify(branches))
  }, [branches])

  useEffect(() => {
    localStorage.setItem('fr_listings', JSON.stringify(listings))
  }, [listings])

  useEffect(() => {
    localStorage.setItem('fr_orders', JSON.stringify(orders))
  }, [orders])

  useEffect(() => {
    localStorage.setItem('fr_active_business_id', activeBusinessId)
    // Automatically switch to first branch of new active business
    const matchingBranches = branches.filter(b => b.businessId === activeBusinessId)
    if (matchingBranches.length > 0) {
      const alreadyActiveForBus = matchingBranches.find(b => b.id === activeBranchId)
      if (!alreadyActiveForBus) {
        setActiveBranchId(matchingBranches[0].id)
      }
    }
  }, [activeBusinessId, branches])

  useEffect(() => {
    localStorage.setItem('fr_active_branch_id', activeBranchId)
  }, [activeBranchId])

  const addBusiness = (name: string, type: string, logo?: string, banner?: string, description?: string) => {
    const newId = `b_${Date.now()}`
    const newBus: Business = {
      id: newId,
      name,
      type,
      logo: logo || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=120&h=120&q=80',
      banner: banner || 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80',
      description: description || 'Bisnis baru yang terdaftar di FoodRescue.'
    }
    setBusinesses(prev => [...prev, newBus])
    return newId
  }

  const updateBusiness = (id: string, data: Partial<Business>) => {
    setBusinesses(prev => prev.map(b => b.id === id ? { ...b, ...data } : b))
  }

  const addBranch = (businessId: string, name: string, address: string, phone: string, hours: string) => {
    const newId = `br_${Date.now()}`
    const newBr: Branch = {
      id: newId,
      businessId,
      name,
      address,
      phone,
      hours,
      status: 'active'
    }
    setBranches(prev => [...prev, newBr])
    return newId
  }

  const updateBranch = (id: string, data: Partial<Branch>) => {
    setBranches(prev => prev.map(b => b.id === id ? { ...b, ...data } : b))
  }

  const addListing = (listing: Omit<Listing, 'id' | 'branchId'>) => {
    const newListing: Listing = {
      ...listing,
      id: `l_${Date.now()}`,
      branchId: activeBranchId
    }
    setListings(prev => [newListing, ...prev])
  }

  const updateListing = (id: string, data: Partial<Listing>) => {
    setListings(prev => prev.map(l => l.id === id ? { ...l, ...data } : l))
  }

  const deleteListing = (id: string) => {
    setListings(prev => prev.filter(l => l.id !== id))
  }

  return (
    <StoreContext.Provider value={{
      businesses,
      branches,
      listings,
      orders,
      activeBusinessId,
      activeBranchId,
      setActiveBusinessId,
      setActiveBranchId,
      addBusiness,
      updateBusiness,
      addBranch,
      updateBranch,
      addListing,
      updateListing,
      deleteListing
    }}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider')
  }
  return context
}
