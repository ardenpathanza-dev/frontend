'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import LoginModal from './LoginModal'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = [
    { name: 'หน้าแรก', href: '/' },
    { name: 'เกี่ยวกับอบูเซฟ', href: '/about' },
    { name: 'ทริปภูเขา', href: '/service' },
    { name: 'สถานที่ท่องเที่ยว', href: '/places' },
    { name: 'ติดต่อเรา', href: '/contact' },
  ]

  return (
    <>
      {/* ================= NAVIGATION ================= */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-slate-950/90 backdrop-blur-xl shadow-lg border-b border-white/10'
            : 'bg-gradient-to-b from-black/50 to-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="flex h-20 items-center justify-between">

            {/* ================= LOGO ================= */}
            <Link
              href="/"
              className="flex items-center gap-3 group"
            >

              {/* Mountain Logo */}
              <div
                className="
                  relative
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  overflow-hidden
                  rounded-2xl
                  bg-gradient-to-br
                  from-sky-400
                  to-emerald-600
                  shadow-lg
                  shadow-emerald-900/30
                  transition-all
                  duration-300
                  group-hover:scale-105
                "
              >

                {/* Mountain */}
                <svg
                  viewBox="0 0 64 64"
                  className="h-9 w-9 text-white"
                  fill="currentColor"
                >
                  <path d="M5 52L23 25L34 39L42 28L59 52H5Z" />
                  <path
                    d="M23 25L28 32L23 38L19 32L23 25Z"
                    className="opacity-60"
                  />
                </svg>

              </div>

              {/* Brand */}
              <div className="flex flex-col">

                <h1
                  className={`text-xl font-extrabold tracking-tight transition-colors duration-300 ${
                    isScrolled
                      ? 'text-white'
                      : 'text-white'
                  }`}
                >
                  อบูเซฟ
                </h1>

                <p
                  className={`text-[10px] font-semibold tracking-[0.25em] transition-colors duration-300 ${
                    isScrolled
                      ? 'text-sky-300'
                      : 'text-white/80'
                  }`}
                >
                  MOUNTAIN GUIDE
                </p>

              </div>

            </Link>

            {/* ================= RIGHT ================= */}
            <div className="flex items-center gap-2 md:gap-4">

              {/* Desktop Menu */}
              <div className="hidden md:flex items-center gap-1">

                {menuItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="
                      px-4
                      py-2.5
                      text-sm
                      font-medium
                      text-white
                      rounded-full
                      transition-all
                      duration-300
                      hover:bg-white/15
                      hover:text-sky-200
                    "
                  >
                    {item.name}
                  </Link>
                ))}

              </div>

              {/* ================= BOOKING BUTTON ================= */}
              <div className="hidden md:block ml-2">

                <Link
                  href="/contact"
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    bg-gradient-to-r
                    from-sky-500
                    to-emerald-500
                    px-6
                    py-2.5
                    text-sm
                    font-bold
                    text-white
                    shadow-lg
                    shadow-emerald-900/30
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:shadow-xl
                  "
                >

                  {/* Compass Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.8}
                    stroke="currentColor"
                    className="h-5 w-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 21a9 9 0 100-18 9 9 0 000 18z"
                    />

                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.5 8.5l-2.25 4.75L8.5 15.5l2.25-4.75L15.5 8.5z"
                    />
                  </svg>

                  จองทริป

                </Link>

              </div>

              {/* ================= LOGIN ================= */}
              <div className="hidden md:block">

                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="
                    rounded-full
                    border
                    border-white/30
                    bg-white/10
                    backdrop-blur-md
                    px-5
                    py-2.5
                    text-sm
                    font-medium
                    text-white
                    transition-all
                    duration-300
                    hover:bg-white/20
                  "
                >
                  เข้าสู่ระบบ
                </button>

              </div>

              {/* ================= MOBILE BUTTON ================= */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="
                  md:hidden
                  rounded-full
                  p-3
                  text-white
                  transition-all
                  hover:bg-white/15
                "
                aria-label="เปิดเมนู"
              >

                <div className="space-y-1.5">

                  <span
                    className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
                      isOpen
                        ? 'translate-y-2 rotate-45'
                        : ''
                    }`}
                  />

                  <span
                    className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
                      isOpen
                        ? 'opacity-0'
                        : ''
                    }`}
                  />

                  <span
                    className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
                      isOpen
                        ? '-translate-y-2 -rotate-45'
                        : ''
                    }`}
                  />

                </div>

              </button>

            </div>

          </div>

          {/* ================= MOBILE MENU ================= */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ${
              isOpen
                ? 'max-h-[600px] opacity-100 pb-4'
                : 'max-h-0 opacity-0'
            }`}
          >

            <div
              className="
                rounded-2xl
                border
                border-white/10
                bg-slate-950/95
                p-4
                shadow-2xl
                backdrop-blur-xl
              "
            >

              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="
                    block
                    rounded-xl
                    px-4
                    py-3
                    text-sm
                    font-medium
                    text-white/80
                    transition-all
                    hover:bg-white/10
                    hover:text-sky-300
                  "
                >
                  {item.name}
                </Link>
              ))}

              <div className="my-3 h-px bg-white/10" />

              {/* Mobile Booking */}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="
                  block
                  w-full
                  rounded-xl
                  bg-gradient-to-r
                  from-sky-500
                  to-emerald-500
                  px-4
                  py-3
                  text-center
                  text-sm
                  font-bold
                  text-white
                  shadow-lg
                "
              >
                🧭 จองทริปภูเขา
              </Link>

              {/* Mobile Login */}
              <button
                onClick={() => {
                  setIsOpen(false)
                  setIsLoginModalOpen(true)
                }}
                className="
                  mt-2
                  w-full
                  rounded-xl
                  border
                  border-white/10
                  bg-white/10
                  px-4
                  py-3
                  text-sm
                  font-medium
                  text-white
                  transition-all
                  hover:bg-white/20
                "
              >
                เข้าสู่ระบบ
              </button>

            </div>

          </div>

        </div>
      </nav>

      {/* ================= LOGIN MODAL ================= */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />

    </>
  )
}