import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { PHONE, TEL } from '../data/cafe.js'
import { Button } from './ui.jsx'

const LINKS = [
  ['Set your table', '#table'],
  ['Menu', '#menu'],
  ['Our house', '#house'],
  ['Catering', '#catering'],
  ['Find us', '#visit'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-mustard" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="wrap flex h-(--header) items-center justify-between gap-3">
        <a href="#top" className="flex min-w-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <img src="/images/logo.png" alt="" className="w-11 shrink-0 sm:w-13" />
          <span className="font-display text-lg leading-none whitespace-nowrap max-[359px]:text-base sm:text-xl">
            Cafe LightHouse
          </span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-7 font-semibold lg:flex">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} className="py-2 decoration-2 underline-offset-8 hover:underline">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button href="#book" className="max-sm:hidden">
            Book a table
          </Button>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
            className="min-h-11 rounded-full border-2 border-stone px-4 font-bold lg:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full -z-10 max-h-[calc(100svh-var(--header))] overflow-y-auto bg-mustard pb-6 shadow-xl lg:hidden"
          >
            <div className="wrap">
              {LINKS.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block border-t border-stone/25 py-3 font-display text-2xl"
                >
                  {label}
                </a>
              ))}
              <div className="mt-3 grid gap-3 min-[400px]:grid-cols-2">
                <Button href="#book" onClick={() => setOpen(false)}>
                  Book a table
                </Button>
                <Button href={TEL} look="white">
                  Call {PHONE}
                </Button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
