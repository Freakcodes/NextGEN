'use client'

import { TrendingUp, ArrowRight } from 'lucide-react'

const trends = [
  { city: 'Mumbai', trend: 'up', change: 'YoY', color: 'text-green-600', bg: 'bg-green-50' },
  { city: 'Bangalore', trend: 'up', change: 'YoY', color: 'text-green-600', bg: 'bg-green-50' },
  { city: 'Hyderabad', trend: 'up', change: 'YoY', color: 'text-green-600', bg: 'bg-green-50' },
  { city: 'Delhi NCR', trend: 'up', change: 'YoY', color: 'text-green-600', bg: 'bg-green-50' },
]

export default function MarketTrends() {
  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Market Trends</h2>
            <p className="text-gray-600">Real estate market insights across major cities</p>
          </div>
          <button className="text-primary hover:text-primary-600 font-semibold flex items-center gap-2 group">
            View Details
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trends.map((trend, index) => (
            <div 
              key={trend.city} 
              className={`${trend.bg} rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-scale-in cursor-pointer`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">{trend.city}</h3>
              <div className={`inline-flex items-center gap-2 ${trend.color} text-3xl font-bold mb-2`}>
                <TrendingUp className="w-8 h-8" />
                <span>{trend.trend}</span>
              </div>
              <p className="text-gray-600 text-sm">{trend.change}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
