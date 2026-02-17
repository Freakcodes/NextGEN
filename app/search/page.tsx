'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Search, MapPin, Clock, ChevronRight, X } from 'lucide-react'

const popularCities = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 
  'Pune', 'Chennai', 'Noida', 'Gurgaon'
]

const recentSearches = [
  { id: 1, text: '4 BHK in Sector 150', icon: <Clock className="w-4 h-4" /> },
  { id: 2, text: '2 BHK Flat in Gurgaon', icon: <Clock className="w-4 h-4" /> },
  { id: 3, text: 'Villa in Hyderabad', icon: <Clock className="w-4 h-4" /> },
]

export default function SearchPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState<'buy' | 'rent'>('buy')
  const [filters, setFilters] = useState({
    bhk: '',
    budget: '',
    ownerOnly: false,
  })

  const handleSearch = (query: string) => {
    if (query.trim()) {
      router.push(`/search/results?q=${encodeURIComponent(query)}&type=${activeTab}`)
    }
  }

  const handleCityClick = (city: string) => {
    router.push(`/search/results?q=${city}&type=${activeTab}`)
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
              className="w-full pl-12 pr-24 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-gray-900 bg-white"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-16 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            )}
            <button 
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary text-white p-2 rounded-lg hover:bg-primary-600 transition-colors"
              onClick={() => handleSearch(searchQuery)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-3 mb-8">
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

        {/* Recent Searches */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Recent Searches</h2>
            <button className="text-primary hover:text-primary-600 font-semibold text-sm">
              Clear All
            </button>
          </div>
          <div className="space-y-3">
            {recentSearches.map((search) => (
              <button
                key={search.id}
                onClick={() => handleSearch(search.text)}
                className="w-full flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 hover:border-primary hover:shadow-md transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="text-gray-400 group-hover:text-primary transition-colors">
                    {search.icon}
                  </div>
                  <span className="text-gray-700 font-medium">{search.text}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
              </button>
            ))}
          </div>
        </div>

        {/* Popular Cities */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Popular Cities</h2>
          <div className="flex flex-wrap gap-3">
            {popularCities.map((city) => (
              <button
                key={city}
                onClick={() => handleCityClick(city)}
                className="px-6 py-3 bg-white rounded-xl border border-gray-200 hover:border-primary hover:shadow-md transition-all font-medium text-gray-700 hover:text-primary"
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* Recommended Section */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recommended for you</h2>
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500">Start searching to see recommendations</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}