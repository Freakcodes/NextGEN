'use client'

import { MapPin, Bed, Droplet, Ruler, Heart } from 'lucide-react'
import { useState } from 'react'

const properties = [
  {
    id: 1,
    title: 'Luxury Penthouse in Bandra',
    location: 'Bandra West, Mumbai',
    price: '₹20.00 Cr',
    beds: 6,
    baths: 7,
    area: '8000 sqft',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
    featured: true,
    verified: true,
  },
  {
    id: 2,
    title: 'Modern Villa with Garden',
    location: 'Whitefield, Bangalore',
    price: '₹3.50 Cr',
    beds: 4,
    baths: 5,
    area: '4500 sqft',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
    featured: false,
    verified: true,
  },
  {
    id: 3,
    title: 'Spacious 3 BHK Apartment',
    location: 'Sector 150, Noida',
    price: '₹1.20 Cr',
    beds: 3,
    baths: 3,
    area: '2200 sqft',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
    featured: false,
    verified: false,
  },
  {
    id: 4,
    title: 'Elegant Duplex with Pool',
    location: 'Golf Course Road, Gurgaon',
    price: '₹5.80 Cr',
    beds: 5,
    baths: 6,
    area: '6000 sqft',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
    featured: true,
    verified: true,
  },
]

export default function FeaturedProperties() {
  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Featured Properties</h2>
            <p className="text-gray-600">Handpicked premium properties for you</p>
          </div>
          <button className="text-primary hover:text-primary-600 font-semibold flex items-center gap-2 group">
            View All
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {properties.map((property, index) => (
            <PropertyCard key={property.id} property={property} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PropertyCard({ property, index }: { property: any; index: number }) {
  const [liked, setLiked] = useState(false)

  return (
    <div 
      className="property-card animate-slide-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img 
          src={property.image} 
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {property.verified && (
            <span className="badge-verified">Verified</span>
          )}
          {property.featured && (
            <span className="badge-featured">FEATURED</span>
          )}
        </div>

        {/* Like Button */}
        <button 
          onClick={() => setLiked(!liked)}
          className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all hover:scale-110"
        >
          <Heart 
            className={`w-5 h-5 ${liked ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} 
          />
        </button>

        {/* Price Tag */}
        <div className="absolute bottom-4 left-4">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2">
            <span className="text-2xl font-bold text-gray-900">{property.price}</span>
          </div>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">{property.title}</h3>
        
        <div className="flex items-center text-gray-600 mb-4">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{property.location}</span>
        </div>

        <div className="flex items-center gap-6 text-gray-700">
          <div className="flex items-center gap-2">
            <Bed className="w-5 h-5 text-gray-400" />
            <span className="font-medium">{property.beds}</span>
          </div>
          <div className="flex items-center gap-2">
            <Droplet className="w-5 h-5 text-gray-400" />
            <span className="font-medium">{property.baths}</span>
          </div>
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-gray-400" />
            <span className="font-medium">{property.area}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
