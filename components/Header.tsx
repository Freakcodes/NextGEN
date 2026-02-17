'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Home, Search, Heart, User, MessageCircle, LogOut } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { supabase } from '@/lib/supabase'
import AuthManager from './auth/AuthManager'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const { user, loading } = useAuth()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.reload()
  }
  
  return (
    <>
      <header className="sticky top-0 z-50 bg-dark text-white shadow-lg">
        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <Home className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold">NxtGen Properties</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/search?type=buy" className="hover:text-primary transition-colors font-medium">
                Buy
              </Link>
              <Link href="/search?type=rent" className="hover:text-primary transition-colors font-medium">
                Rent
              </Link>
              <Link href="#projects" className="hover:text-primary transition-colors font-medium">
                Projects
              </Link>
              <Link href="#insights" className="hover:text-primary transition-colors font-medium">
                Insights
              </Link>
              <Link href="#commercial" className="hover:text-primary transition-colors font-medium">
                Commercial
              </Link>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <Link href="/search" className="p-2 hover:bg-dark-400 rounded-full transition-colors">
                <Search className="w-5 h-5" />
              </Link>
              <button className="p-2 hover:bg-dark-400 rounded-full transition-colors">
                <Heart className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-dark-400 rounded-full transition-colors">
                <MessageCircle className="w-5 h-5" />
              </button>
              
              {loading ? (
                <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : user ? (
                <>
                  <Link href="/profile" className="flex items-center gap-3 px-4 py-2 bg-dark-400 rounded-full hover:bg-dark-300 transition-colors">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <User className="w-4 h-4" />
                    </div>
                    <span className="font-medium">{user.name}</span>
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="p-2 hover:bg-dark-400 rounded-full transition-colors"
                    title="Logout"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </>
              ) : (
                <button 
                  onClick={() => setAuthModalOpen(true)} 
                  className="bg-primary hover:bg-primary-600 text-white font-semibold py-2 px-6 rounded-full transition-all duration-300"
                >
                  Login
                </button>
              )}
              
              <button className="btn-primary">Post FREE</button>
            </div>

            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2 hover:bg-dark-400 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-dark-400 animate-fade-in">
              <nav className="flex flex-col space-y-4">
                <Link 
                  href="/search?type=buy" 
                  className="hover:text-primary transition-colors font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Buy
                </Link>
                <Link 
                  href="/search?type=rent" 
                  className="hover:text-primary transition-colors font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Rent
                </Link>
                <Link 
                  href="#projects" 
                  className="hover:text-primary transition-colors font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Projects
                </Link>
                <Link 
                  href="#insights" 
                  className="hover:text-primary transition-colors font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Insights
                </Link>
                <Link 
                  href="#commercial" 
                  className="hover:text-primary transition-colors font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Commercial
                </Link>
                
                {loading ? (
                  <div className="flex justify-center py-4">
                    <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  </div>
                ) : user ? (
                  <>
                    <Link 
                      href="/profile"
                      className="flex items-center gap-3 px-4 py-3 bg-dark-400 rounded-xl hover:bg-dark-300 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold">{user.name}</p>
                        <p className="text-sm text-gray-400">{user.email}</p>
                      </div>
                    </Link>
                    <button 
                      onClick={() => {
                        handleLogout()
                        setMobileMenuOpen(false)
                      }}
                      className="flex items-center gap-2 text-red-400 hover:text-red-300 font-medium px-4 py-2 transition-colors"
                    >
                      <LogOut className="w-5 h-5" />
                      Logout
                    </button>
                  </>
                ) : (
                  <button 
                    onClick={() => {
                      setAuthModalOpen(true)
                      setMobileMenuOpen(false)
                    }} 
                    className="btn-primary w-full"
                  >
                    Login
                  </button>
                )}
                
                <button className="btn-primary w-full">Post FREE</button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Auth Modal */}
      <AuthManager 
        isOpen={authModalOpen} 
        onClose={() => setAuthModalOpen(false)} 
        initialMode="login" 
      />
    </>
  )
}