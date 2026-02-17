'use client'

import { useState, useTransition } from 'react'
import { toggleFavorite } from '@/app/actions/favourite'
// import { useAuthStore } from '@/stores/authStore' // adjust path
import { Heart } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'

export function FavouriteButton({ 
  propertyId, 
  initialIsFavourited 
}: { 
  propertyId: string
  initialIsFavourited: boolean 
}) {
  const { user, loading } = useAuth()
  const [isFavourited, setIsFavourited] = useState(initialIsFavourited)
  const [isPending, startTransition] = useTransition()
  const [showTooltip, setShowTooltip] = useState(false)

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!user) {
      console.log('Please login to favourite')
      return
    }

    startTransition(async () => {
      const result = await toggleFavorite( propertyId)
      
      if (result.success) {
        setIsFavourited(result.action === 'added')
      } else {
        console.error(result.error)
      }
    })
  }

  return (
    <div className="absolute top-4 right-4 group">
      <button
        onClick={handleToggle}
        disabled={isPending || !user}
        onMouseEnter={() => !user && setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className={`p-2 rounded-full transition-all backdrop-blur-sm ${
          isFavourited 
            ? 'bg-white/95 text-red-500' 
            : 'bg-white/80 text-gray-600 hover:bg-white/95'
        } ${isPending ? 'opacity-50' : ''} ${!user ? 'opacity-50 cursor-not-allowed' : 'hover:scale-110'} shadow-md`}
        aria-label={isFavourited ? 'Remove from favourites' : 'Add to favourites'}
      >
        <Heart 
          className="w-5 h-5"
          fill={isFavourited ? 'currentColor' : 'none'}
          strokeWidth={2}
        />
      </button>
      
      {/* Tooltip */}
      {showTooltip && !user && (
        <div className="absolute top-full right-0 mt-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap shadow-lg z-50 animate-fade-in">
          Login to set favourites
          <div className="absolute -top-1 right-4 w-2 h-2 bg-gray-900 rotate-45" />
        </div>
      )}
    </div>
  )
}