'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PropertyCard from '@/components/PropertyCard'
import { Search, X, SlidersHorizontal } from 'lucide-react'
import { useProperties } from '@/hooks/useProperties'
import PropertyCardSkeleton from '@/components/PropertyCardSkeleton'
import { useAuthStore } from '@/stores/authStore'
import { supabase } from '@/lib/supabase'

function SearchResultsContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''
  const type = searchParams.get('type') || 'rent'
  const user = useAuthStore((state) => state.user)

  const [searchQuery, setSearchQuery] = useState(query)
  const [activeTab, setActiveTab] = useState<'buy' | 'rent'>(type as 'buy' | 'rent')
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    bhk: '',
    budget: '',
    ownerOnly: false,
  })
  const [favouriteIds, setFavouriteIds] = useState<Set<string>>(new Set())

  // Fetch properties based on search
  const { properties, loading, error } = useProperties({
    city: searchQuery,
    type: activeTab,
    bhk: filters.bhk ? [filters.bhk as any] : undefined,
    ownerOnly: filters.ownerOnly,
  })

  // Fetch user's favourites
  useEffect(() => {
    async function fetchFavourites() {
      if (!user) {
        setFavouriteIds(new Set())
        return
      }

     
      const { data } = await supabase
        .from('favourites')
        .select('property_id')
        .eq('user_id', user.id)

      if (data) {
        setFavouriteIds(new Set(data.map(f => f.property_id)))
      }
    }

    fetchFavourites()
  }, [user, properties]) // Re-fetch when user changes or properties load

  // Update URL when filters change
  useEffect(() => {
    if (searchQuery) {
      router.push(`/search/results?q=${encodeURIComponent(searchQuery)}&type=${activeTab}`)
    }
  }, [activeTab])

  const handleSearch = (newQuery: string) => {
    if (newQuery.trim()) {
      setSearchQuery(newQuery)
      router.push(`/search/results?q=${encodeURIComponent(newQuery)}&type=${activeTab}`)
    }
  }

  const clearSearch = () => {
    setSearchQuery('')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container-custom py-6">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by city, locality or project"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
              className="w-full pl-12 pr-24 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-gray-900 bg-white"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-16 top-1/2 -translate-y-1/2 bg-gray-200 hover:bg-gray-300 rounded-full p-1.5 transition-colors"
              >
                <X className="w-4 h-4 text-gray-600" />
              </button>
            )}
            <button 
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary text-white p-2 rounded-lg hover:bg-primary-600 transition-colors"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-3 mb-6">
          <button
            onClick={() => setActiveTab('buy')}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              activeTab === 'buy'
                ? 'bg-primary text-white'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-primary'
            }`}
          >
            Buy
          </button>
          <button
            onClick={() => setActiveTab('rent')}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              activeTab === 'rent'
                ? 'bg-primary text-white'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-primary'
            }`}
          >
            Rent
          </button>
          
          <select
            value={filters.bhk}
            onChange={(e) => setFilters({ ...filters, bhk: e.target.value })}
            className="px-6 py-2 rounded-full bg-white text-gray-700 border border-gray-200 hover:border-primary focus:outline-none focus:border-primary transition-all"
          >
            <option value="">BHK</option>
            <option value="1RK">1 RK</option>
            <option value="1BHK">1 BHK</option>
            <option value="2BHK">2 BHK</option>
            <option value="3BHK">3 BHK</option>
            <option value="4BHK">4 BHK</option>
            <option value="5+BHK">5+ BHK</option>
          </select>

          <select
            value={filters.budget}
            onChange={(e) => setFilters({ ...filters, budget: e.target.value })}
            className="px-6 py-2 rounded-full bg-white text-gray-700 border border-gray-200 hover:border-primary focus:outline-none focus:border-primary transition-all"
          >
            <option value="">Budget</option>
            <option value="0-50">Under ₹50 Lakh</option>
            <option value="50-100">₹50 Lakh - ₹1 Cr</option>
            <option value="100-200">₹1 Cr - ₹2 Cr</option>
            <option value="200-500">₹2 Cr - ₹5 Cr</option>
            <option value="500+">Above ₹5 Cr</option>
          </select>

          <button
            onClick={() => setFilters({ ...filters, ownerOnly: !filters.ownerOnly })}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              filters.ownerOnly
                ? 'bg-primary text-white'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-primary'
            }`}
          >
            Owner Only
          </button>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600 font-medium">
            {loading ? 'Searching...' : `${properties.length} properties found`}
          </p>
          {error && (
            <p className="text-red-500 text-sm mt-2">Error: {error}</p>
          )}
        </div>

        {/* Property Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <PropertyCardSkeleton key={i} />
            ))}
          </div>
        ) : properties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property, index) => (
              <PropertyCard 
                key={property.id} 
                property={property} 
                index={index}
                
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-12 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No properties found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default function SearchResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <SearchResultsContent />
    </Suspense>
  )
}