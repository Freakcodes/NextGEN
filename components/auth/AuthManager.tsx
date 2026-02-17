'use client'

import { useState } from 'react'
import LoginModal from '../LoginModal'
import SignupModal from '../SignupModal'
import VerifyModal from './VerifyModal'


interface AuthManagerProps {
  initialMode?: 'login' | 'signup'
  isOpen: boolean
  onClose: () => void
}

export default function AuthManager({ initialMode = 'login', isOpen, onClose }: AuthManagerProps) {
  const [mode, setMode] = useState<'login' | 'signup' | 'verify'>(initialMode)
  const [phone, setPhone] = useState('')

  const handleSwitchToSignup = () => setMode('signup')
  const handleSwitchToLogin = () => setMode('login')
  const handleSwitchToVerify = (phoneNumber: string) => {
    setPhone(phoneNumber)
    setMode('verify')
  }
  const handleBackToLogin = () => setMode('login')

  return (
    <>
      <LoginModal
        isOpen={isOpen && mode === 'login'}
        onClose={onClose}
        onSwitchToSignup={handleSwitchToSignup}
        onSwitchToVerify={handleSwitchToVerify}
      />
      <SignupModal
        isOpen={isOpen && mode === 'signup'}
        onClose={onClose}
        onSwitchToLogin={handleSwitchToLogin}
      />
      <VerifyModal
        isOpen={isOpen && mode === 'verify'}
        onClose={onClose}
        phone={phone}
        onBack={handleBackToLogin}
      />
    </>
  )
}