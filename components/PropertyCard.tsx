'use client'

import { useState } from 'react'
import { MapPin, Bed, Droplet, Ruler, Heart } from 'lucide-react'
import { Property } from '@/types'
import { FavouriteButton } from './FavouriteButton'

interface PropertyCardProps {
  property: Property
  index: number
  initialIsFavourited?: boolean
}

export default function PropertyCard({ property, index, initialIsFavourited = false }: PropertyCardProps) {
  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(2)} Lakh`
    }
    return `₹${price.toLocaleString('en-IN')}`
  }

  return (
    <div 
      className="property-card animate-slide-up"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img 
          src={property.photos[0] || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'} 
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
        <FavouriteButton 
          propertyId={property.id}
          initialIsFavourited={initialIsFavourited}
        />

        
        

        {/* Price Tag */}
        <div className="absolute bottom-4 left-4">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2">
            <span className="text-xl font-bold text-gray-900">{formatPrice(property.price)}</span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">{property.title}</h3>
        
        <div className="flex items-center text-gray-600 mb-4">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{property.locality}, {property.city}</span>
        </div>

        <div className="flex items-center gap-4 text-gray-700">
          <div className="flex items-center gap-1">
            <Bed className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-medium">{property.bedrooms}</span>
          </div>
          <div className="flex items-center gap-1">
            <Droplet className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-medium">{property.bathrooms}</span>
          </div>
          <div className="flex items-center gap-1">
            <Ruler className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-medium">{property.area_sqft} sqft</span>
          </div>
        </div>
      </div>
    </div>
  )
}