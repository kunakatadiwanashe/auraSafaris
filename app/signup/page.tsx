// "use client"

// import { useState } from 'react'
// import { useRouter } from 'next/navigation'
// import Link from 'next/link'

// export default function SignupPage() {
//   const [name, setName] = useState('')
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const [error, setError] = useState('')
//   const [loading, setLoading] = useState(false)
//   const router = useRouter()

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setLoading(true)
//     setError('')

//     try {
//       const response = await fetch('/api/auth/signup', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ name, email, password }),
//       })

//       const data = await response.json()

//       if (!response.ok) {
//         setError(data.error || 'An error occurred')
//       } else {
//         // Redirect to login page after successful signup
//         router.push('/login')
//       }
//     } catch (error) {
//       setError('An error occurred. Please try again.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (

//     <>
//             <main className="mx-auto w-full px-6 bg-[#0000006e] bg-blend-overlay py-16 bg-[url(https://res.cloudinary.com/dvqhcm07a/image/upload/v1762774213/d32fec43cdffe3f5cb38b11b959b772e6dd6ff85_o7bqjj.png)] h-[10vh] flex flex-col items-center justify-center bg-cover bg-center">
                 
//         </main>

//         <section className="bg-white py-12 flex">
//     <main className="w-[50vw] px-25 py-4">
//       <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-center">Sign Up</h1>

//       <form onSubmit={handleSubmit} className="space-y-6">
//         {error && (
//           <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
//             {error}
//           </div>
//         )}

//         <div>
//           <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
//           <input
//             type="text"
//             id="name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#cc9933]"
//             required
//           />
//         </div>

//         <div>
//           <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
//           <input
//             type="email"
//             id="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#cc9933]"
//             required
//           />
//         </div>

//         <div>
//           <label htmlFor="password" className="block text-sm font-medium mb-2">Password</label>
//           <input
//             type="password"
//             id="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#cc9933]"
//             required
//           />
//         </div>

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full inline-flex items-center justify-center rounded-md bg-[#cc9933] px-6 py-3 text-sm font-medium text-white hover:bg-[#b3832b] transition-colors disabled:opacity-50"
//         >
//           {loading ? 'Signing up...' : 'Sign Up'}
//         </button>
//       </form>

//       <p className="mt-6 text-center text-sm text-gray-600">
//         Already have an account?{' '}
//         <Link href="/login" className="text-[#cc9933] hover:underline">
//           Login
//         </Link>
//       </p>
//     </main>
    
// </section>
//     </>
//   )
// }






"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'

export default function SignupPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!agreed) {
      setError("Please agree to the terms & policy")
      return
    }
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      })

      const data = await response.json()
      if (!response.ok) {
        setError(data.error || 'An error occurred')
      } else {
        router.push('/login')
      }
    } catch (error) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
            <main className="mx-auto w-full px-6 bg-[#0000006e] bg-blend-overlay py-16 bg-[url(https://res.cloudinary.com/dvqhcm07a/image/upload/v1762774213/d32fec43cdffe3f5cb38b11b959b772e6dd6ff85_o7bqjj.png)] h-[10vh] flex flex-col items-center justify-center bg-cover bg-center">
  </main>
    <div className="flex h-[89vh] bg-white font-sans">
      {/* Left Section: Form */}
      <main className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-12">
        <div className="max-w-md w-full mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-10">Get Started Now</h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="text-red-500 text-sm mb-4">{error}</div>
            )}

            <div>
              <label className="block text-sm font-semibold mb-1">Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Email address</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Password</label>
              <input
                type="password"
                placeholder="Name"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="flex items-center gap-2 py-2">
              <input 
                type="checkbox" 
                id="terms" 
                className="rounded border-gray-300 accent-[#3D5A26]"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              <label htmlFor="terms" className="text-xs text-gray-700">
                I agree to the <span className="underline font-semibold cursor-pointer">terms & policy</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#3D5A26] text-white py-3 rounded-lg font-semibold hover:bg-[#2f451d] transition-colors disabled:opacity-70 mt-4"
            >
              {loading ? 'Signing up...' : 'Signup'}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-gray-200"></span></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-gray-400">Or</span></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 border border-gray-200 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition-all">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-4 h-4" alt="Google" />
              Sign in with Google
            </button>
            <button className="flex items-center justify-center gap-2 border border-gray-200 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition-all">
              <img src="https://www.svgrepo.com/show/442923/apple.svg" className="w-4 h-4" alt="Apple" />
              Sign in with Apple
            </button>
          </div>

          <p className="mt-10 text-center text-sm text-gray-600">
            Have an account?{' '}
            <Link href="/login" className="text-blue-600 font-bold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </main>

      {/* Right Section: Image */}
      <section className="hidden lg:block lg:w-1/2 relative bg-[#F2F2F2]">
        
        <img 
          src="https://res.cloudinary.com/dvqhcm07a/image/upload/v1762774213/d32fec43cdffe3f5cb38b11b959b772e6dd6ff85_o7bqjj.png" 
          alt="Monstera leaves" 
          className="h-full w-full object-cover"
        />
        </section>
     
    </div>
    </>
  )
}
