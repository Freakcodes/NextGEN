'use client'

import { Calendar, MapPin } from 'lucide-react'

const projects = [
  {
    id: 1,
    name: 'DLF The Camellias',
    developer: 'by DLF Ltd',
    location: 'Golf Course Road, Gurgaon',
    price: '₹8 Cr - ₹25 Cr',
    launch: 'Feb 2026',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
  },
  {
    id: 2,
    name: 'Godrej Reserve',
    developer: 'by Godrej Properties',
    location: 'Chandivali, Mumbai',
    price: '₹2.5 Cr - ₹6 Cr',
    launch: 'Mar 2026',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
  },
  {
    id: 3,
    name: 'Prestige City',
    developer: 'by Prestige Group',
    location: 'Sarjapur Road, Bangalore',
    price: '₹1.2 Cr - ₹3.5 Cr',
    launch: 'Apr 2026',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
  },
  {
    id: 4,
    name: 'Lodha Crown',
    developer: 'by Lodha Group',
    location: 'Thane, Mumbai',
    price: '₹1.8 Cr - ₹4.2 Cr',
    launch: 'May 2026',
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800',
  },
]

export default function ProjectLaunches() {
  return (
    <section className="py-16 bg-gradient-to-br from-orange-50 to-red-50">
      <div className="container-custom">
        <div className="flex items-center mb-3">
          <span className="badge-new mr-3">NEW</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Project Launches</h2>
        </div>
        <p className="text-gray-600 mb-10">Upcoming premium residential projects</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className="property-card animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden aspect-[3/4]">
                <img 
                  src={project.image} 
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-bold mb-1">{project.name}</h3>
                  <p className="text-sm text-gray-200 mb-3">{project.developer}</p>
                  
                  <div className="flex items-center text-sm mb-3">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>{project.location}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary-200">{project.price}</span>
                    <div className="flex items-center gap-1 bg-green-500/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
                      <Calendar className="w-3 h-3" />
                      {project.launch}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
