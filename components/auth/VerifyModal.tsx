'use client'

import { useState, useRef, KeyboardEvent } from 'react'
import { X, ArrowLeft } from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface VerifyModalProps {
  isOpen: boolean
  onClose: () => void
  phone: string
  onBack: () => void
}

export default function VerifyModal({ isOpen, onClose, phone, onBack }: VerifyModalProps) {
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null)
  const inputs = useRef<(HTMLInputElement | null)[]>([])

  if (!isOpen) return null

  const handleOtpChange = (value: string, index: number) => {
    const digit = value.replace(/[^0-9]/g, '')
    const newOtp = [...otp]
    newOtp[index] = digit
    setOtp(newOtp)

    if (digit && index < 5) {
      inputs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace') {
      if (!otp[index] && index > 0) {
        const newOtp = [...otp]
        newOtp[index - 1] = ''
        setOtp(newOtp)
        inputs.current[index - 1]?.focus()
      } else {
        const newOtp = [...otp]
        newOtp[index] = ''
        setOtp(newOtp)
      }
    }
  }

  const handleVerify = async () => {
    const otpCode = otp.join('')
    if (otpCode.length < 6) {
      alert('Please enter the complete OTP')
      return
    }

    setLoading(true)
    try {
      const { error } = await supabase.auth.verifyOtp({
        phone: phone,
        token: otpCode,
        type: 'sms',
      })

      if (error) throw error
      
      alert('Verification successful!')
      onClose()
      window.location.reload()
    } catch (error: any) {
      alert(error.message || 'Verification failed')
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    try {
      const { error } = await supabase.auth.signInWithOtp({
        phone: phone,
      })

      if (error) throw error
      alert('OTP sent successfully')
    } catch (error: any) {
      alert(error.message || 'Failed to resend OTP')
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full p-8 relative animate-scale-in">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Verification</h2>
          <p className="text-gray-600">
            Enter the OTP code sent to +{phone}
          </p>
        </div>

        <div className="flex justify-between mb-8">
          {otp.map((digit, index) => {
            const isFocused = focusedIndex === index
            const isFilled = digit !== ''
            
            return (
              <input
                key={index}
                ref={(ref) => { inputs.current[index] = ref }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onFocus={() => setFocusedIndex(index)}
                onBlur={() => setFocusedIndex(null)}
                className={`w-14 h-16 text-center text-2xl font-bold rounded-xl transition-all ${
                  isFilled
                    ? 'bg-primary/10 border-2 border-primary text-primary'
                    : isFocused
                    ? 'bg-gray-50 border-2 border-gray-400'
                    : 'bg-gray-50 border border-gray-200'
                }`}
              />
            )
          })}
        </div>

        {loading && (
          <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 mb-6 flex items-center justify-center">
            <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin mr-3" />
            <span className="text-primary font-medium">Verifying...</span>
          </div>
        )}

        <div className="flex items-center justify-center mb-6">
          <span className="text-gray-600">Didn't receive OTP? </span>
          <button
            onClick={handleResend}
            className="text-primary font-semibold ml-2 hover:text-primary-600"
          >
            Resend
          </button>
        </div>

        <button
          onClick={handleVerify}
          disabled={loading}
          className="btn-primary w-full"
        >
          {loading ? 'Verifying...' : 'Continue'}
        </button>
      </div>
    </div>
  )
}