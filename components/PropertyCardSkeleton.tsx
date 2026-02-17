export default function PropertyCardSkeleton({ index = 0 }: { index?: number }) {
  return (
    <div 
      className="property-card animate-slide-up"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="relative overflow-hidden aspect-[4/3] bg-gray-200 animate-pulse">
        {/* Image Skeleton */}
        <div className="w-full h-full bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%] animate-shimmer" />
        
        {/* Badges Skeleton */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <div className="w-20 h-6 bg-white/70 rounded-full animate-pulse" />
          <div className="w-24 h-6 bg-white/70 rounded-full animate-pulse" />
        </div>

        {/* Like Button Skeleton */}
        <div className="absolute top-4 right-4 w-10 h-10 bg-white/70 rounded-full animate-pulse" />

        {/* Price Tag Skeleton */}
        <div className="absolute bottom-4 left-4">
          <div className="bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2">
            <div className="w-24 h-6 bg-gray-300 rounded animate-pulse" />
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Title Skeleton */}
        <div className="w-3/4 h-6 bg-gray-200 rounded mb-2 animate-pulse" />
        
        {/* Location Skeleton */}
        <div className="flex items-center mb-4">
          <div className="w-4 h-4 bg-gray-200 rounded mr-1 animate-pulse" />
          <div className="w-32 h-4 bg-gray-200 rounded animate-pulse" />
        </div>

        {/* Stats Skeleton */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-gray-200 rounded animate-pulse" />
            <div className="w-6 h-4 bg-gray-200 rounded animate-pulse" />
          </div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-gray-200 rounded animate-pulse" />
            <div className="w-6 h-4 bg-gray-200 rounded animate-pulse" />
          </div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-gray-200 rounded animate-pulse" />
            <div className="w-12 h-4 bg-gray-200 rounded animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  )
}