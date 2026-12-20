import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { LogOut, Package } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../lib/utils'

export const AccountPage: React.FC = () => {
  const { user, orders, signIn, signOut } = useStore()
  const [tab, setTab] = useState<'signin' | 'register'>('signin')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    const displayName =
      tab === 'register' && name.trim()
        ? name.trim()
        : email.split('@')[0].replace(/[._-]/g, ' ')
    signIn({ name: displayName, email: email.trim() })
  }

  return (
    <main className="min-h-screen bg-[#FAF5E9] pt-[86px] text-[#211613]">
      <div className="mx-auto max-w-4xl px-6 py-16 sm:px-10 lg:py-24">
        <p className="font-sans-ui text-[10px] uppercase tracking-[0.34em] text-[#A66B70]">
          House of Mandara
        </p>
        <h1 className="font-display mt-2 text-5xl font-light text-[#420D1B]">
          Member <span className="italic text-[#A66B70]">Access.</span>
        </h1>

        {user ? (
          <div className="mt-12 space-y-10">
            <div className="flex flex-col justify-between gap-4 border border-[#C5A059]/40 bg-[#420D1B] p-8 text-[#FAF5E9] sm:flex-row sm:items-center">
              <div>
                <p className="font-sans-ui text-[10px] uppercase tracking-[0.28em] text-[#C5A059]">
                  Welcome Back
                </p>
                <h2 className="font-display mt-1 text-3xl font-light capitalize">{user.name}</h2>
                <p className="font-sans-ui text-xs text-[#E4D2AC]/75">{user.email}</p>
              </div>
              <button
                type="button"
                onClick={signOut}
                className="inline-flex items-center gap-2 border border-[#C5A059]/55 px-5 py-2.5 font-sans-ui text-[10px] uppercase tracking-[0.24em] text-[#E4D2AC] hover:bg-[#C5A059]/15"
              >
                <LogOut className="h-3.5 w-3.5" /> Sign Out
              </button>
            </div>

            <div>
              <h3 className="font-display text-3xl font-light text-[#420D1B]">Order History</h3>
              {orders.length === 0 ? (
                <div className="mt-5 border border-[#C5A059]/30 bg-[#F3ECDB]/55 p-12 text-center">
                  <Package className="mx-auto h-9 w-9 text-[#C5A059]" strokeWidth={1.2} />
                  <p className="font-display mt-3 text-2xl text-[#420D1B]">No orders yet</p>
                  <Link
                    to="/explore"
                    className="mt-5 inline-block bg-[#420D1B] px-7 py-3 font-sans-ui text-[10px] uppercase tracking-[0.24em] text-[#FAF5E9]"
                  >
                    Explore Weaves
                  </Link>
                </div>
              ) : (
                <div className="mt-5 space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="border border-[#C5A059]/35 bg-[#F3ECDB]/45 p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5A059]/20 pb-3">
                        <span className="font-sans-ui text-xs font-medium tracking-[0.16em] text-[#420D1B]">
                          {order.id} · {order.date}
                        </span>
                        <span className="bg-[#420D1B] px-3 py-1 font-sans-ui text-[9px] uppercase tracking-[0.22em] text-[#E4D2AC]">
                          {order.status}
                        </span>
                      </div>
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                        <p className="font-sans-ui text-xs text-[#211613]/70">
                          {order.items.map((i) => `${i.name} × ${i.quantity}`).join(', ')}
                        </p>
                        <span className="font-display text-2xl text-[#420D1B]">
                          {formatINR(order.total)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-12 max-w-lg border border-[#C5A059]/40 bg-[#F3ECDB]/60 p-8 sm:p-10">
            <div className="mb-8 flex border-b border-[#C5A059]/30">
              <button
                type="button"
                onClick={() => setTab('signin')}
                className={`flex-1 pb-3 font-sans-ui text-[11px] uppercase tracking-[0.24em] transition-colors ${
                  tab === 'signin'
                    ? 'border-b-2 border-[#420D1B] text-[#420D1B]'
                    : 'text-[#211613]/50'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setTab('register')}
                className={`flex-1 pb-3 font-sans-ui text-[11px] uppercase tracking-[0.24em] transition-colors ${
                  tab === 'register'
                    ? 'border-b-2 border-[#420D1B] text-[#420D1B]'
                    : 'text-[#211613]/50'
                }`}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleAuth} className="space-y-5">
              {tab === 'register' && (
                <div>
                  <label className="font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#420D1B]/75">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full border border-[#C5A059]/45 bg-[#FAF5E9] px-4 py-3 text-sm focus:border-[#420D1B] focus:outline-none"
                  />
                </div>
              )}
              <div>
                <label className="font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#420D1B]/75">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full border border-[#C5A059]/45 bg-[#FAF5E9] px-4 py-3 text-sm focus:border-[#420D1B] focus:outline-none"
                />
              </div>
              <div>
                <label className="font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#420D1B]/75">
                  Password
                </label>
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1.5 w-full border border-[#C5A059]/45 bg-[#FAF5E9] px-4 py-3 text-sm focus:border-[#420D1B] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="zari-sweep w-full bg-[#420D1B] py-4 font-sans-ui text-[11px] uppercase tracking-[0.26em] text-[#FAF5E9] hover:bg-[#2C0711]"
              >
                {tab === 'signin' ? 'Sign In' : 'Create Member Account'}
              </button>
              <p className="font-sans-ui text-center text-[10px] text-[#211613]/55">
                Preview session stored locally in your browser.
              </p>
            </form>
          </div>
        )}
      </div>
    </main>
  )
}
