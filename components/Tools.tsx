'use client'

import { Calculator, Wallet, TrendingUp, FileText } from 'lucide-react'

const tools = [
  {
    icon: <Calculator className="w-10 h-10" />,
    title: 'Budget Calculator',
    description: 'Check your affordability range for buying home',
    color: 'from-orange-400 to-red-500',
  },
  {
    icon: <Wallet className="w-10 h-10" />,
    title: 'EMI Calculator',
    description: 'Calculate your home loan EMI',
    color: 'from-blue-400 to-cyan-500',
  },
  {
    icon: <TrendingUp className="w-10 h-10" />,
    title: 'Price Trends',
    description: 'Track property prices in your area',
    color: 'from-green-400 to-emerald-500',
  },
  {
    icon: <FileText className="w-10 h-10" />,
    title: 'Documentation Guide',
    description: 'Complete guide for property paperwork',
    color: 'from-purple-400 to-pink-500',
  },
]

export default function Tools() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <Calculator className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Use Popular Tools</h2>
          </div>
          <p className="text-gray-600">Go from browsing to buying with these helpful tools</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((tool, index) => (
            <div 
              key={tool.title} 
              className="group bg-white rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${tool.color} rounded-2xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                {tool.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                {tool.title}
                <svg className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </h3>
              <p className="text-gray-600 text-sm">{tool.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
