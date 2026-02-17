'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, MapPin, Home as HomeIcon, Building2, Lightbulb, Store } from 'lucide-react'

export default function Hero() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeType, setActiveType] = useState<'buy' | 'rent'>('buy')

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/search/results?q=${encodeURIComponent(searchQuery)}&type=${activeType}`)
    } else {
      router.push(`/search?type=${activeType}`)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <section className="relative bg-gradient-to-br from-dark via-dark-600 to-dark-700 text-white py-20 md:py-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Find Your Dream Home
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Explore real estate options in top cities
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-4xl mx-auto mb-12 animate-slide-up">
          <div className="bg-white rounded-2xl shadow-2xl p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder='Search "Sector 150"'
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-gray-900"
                />
              </div>
              <button 
                onClick={handleSearch}
                className="btn-primary flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <MapPin className="w-5 h-5" />
                <span>Search Properties</span>
              </button>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-3 mt-6">
              <button 
                onClick={() => setActiveType('buy')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeType === 'buy'
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Buy
              </button>
              <button 
                onClick={() => setActiveType('rent')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeType === 'rent'
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Rent
              </button>
              <button 
                onClick={() => router.push(`/search?type=${activeType}`)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                BHK
              </button>
              <button 
                onClick={() => router.push(`/search?type=${activeType}`)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                Budget
              </button>
              <button 
                onClick={() => router.push(`/search?type=${activeType}`)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                Owner Only
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="max-w-4xl mx-auto animate-slide-up animation-delay-200">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <ActionCard 
              icon={<HomeIcon />} 
              label="Buy" 
              active={activeType === 'buy'}
              onClick={() => {
                setActiveType('buy')
                router.push('/search?type=buy')
              }}
            />
            <ActionCard 
              icon={<Search />} 
              label="Rent"
              active={activeType === 'rent'}
              onClick={() => {
                setActiveType('rent')
                router.push('/search?type=rent')
              }}
            />
            <ActionCard 
              icon={<Building2 />} 
              label="Projects"
              onClick={() => router.push('/search?type=buy')}
            />
            <ActionCard 
              icon={<Lightbulb />} 
              label="Insights"
              onClick={() => router.push('/search')}
            />
            <ActionCard 
              icon={<Store />} 
              label="Commercial"
              onClick={() => router.push('/search?type=buy&category=commercial')}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

interface ActionCardProps {
  icon: React.ReactNode
  label: string
  active?: boolean
  onClick?: () => void
}

function ActionCard({ icon, label, active = false, onClick }: ActionCardProps) {
  return (
    <button 
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center p-6 rounded-2xl transition-all duration-300
        ${active 
          ? 'bg-primary text-white shadow-lg scale-105' 
          : 'bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 hover:scale-105'
        }
      `}
    >
      <div className="w-12 h-12 mb-2 flex items-center justify-center">
        {icon}
      </div>
      <span className="font-semibold">{label}</span>
    </button>
  )
}