'use client'

import { MapPin } from 'lucide-react'

const cities = [
  { name: 'Mumbai', properties: '2500+', image: 'https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=400' },
  { name: 'Delhi', properties: '1800+', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400' },
  { name: 'Bangalore', properties: '2100+', image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400' },
  { name: 'Hyderabad', properties: '1500+', image: 'https://images.unsplash.com/photo-1624252184857-7fbb10c0c617?w=400' },
  { name: 'Pune', properties: '1200+', image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400' },
  { name: 'Chennai', properties: '1100+', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400' },
  { name: 'Noida', properties: '900+', image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400' },
  { name: 'Gurgaon', properties: '1000+', image: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=400' },
]

export default function PopularCities() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Popular Cities</h2>
            <p className="text-gray-600">Explore properties in top cities across India</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
          {cities.map((city, index) => (
            <div 
              key={city.name} 
              className="group cursor-pointer animate-scale-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="relative overflow-hidden rounded-2xl aspect-square">
                <img 
                  src={city.image} 
                  alt={city.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                  <div className="w-16 h-16 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <MapPin className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-1">{city.name}</h3>
                  <p className="text-gray-200 text-sm">{city.properties} properties</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
