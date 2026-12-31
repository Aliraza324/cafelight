import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { MENU_PDF, money } from '../data/cafe.js'
import { MAX, MENU } from '../data/menu.js'
import { Bowl, Out } from './ui.jsx'

export default function Menu({ order, add }) {
  const [id, setId] = useState('stews')
  const top = useRef(null)
  const cat = MENU.find((c) => c.id === id)
  const full = order.length >= MAX

  const pick = (e, next) => {
    setId(next)
    e.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
    if (top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView()
  }

  return (
    <section id="menu" className="relative z-10 bg-white pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h2 className="title text-chilli">The whole menu</h2>
        <p className="max-w-[44ch]">
          Prices in Singapore dollars, no GST. Dine-in adds 10% service. We are not halal-certified.{' '}
          <Out href={MENU_PDF}>Printed menu (PDF)</Out>
        </p>
      </div>

      <div ref={top} className="scroll-mt-(--header)" />
      <div className="sticky top-(--header) z-20 mt-8 bg-white py-3">
        <div role="group" aria-label="Menu sections" className="wrap no-bar flex gap-1.5 overflow-x-auto">
          {MENU.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={c.id === id}
              onClick={(e) => pick(e, c.id)}
              className={`relative min-h-11 shrink-0 rounded-full px-4 font-bold transition-colors ${c.id === id ? 'text-white' : 'hover:bg-butter'}`}
            >
              {c.id === id && (
                <motion.span
                  layoutId="tab"
                  className="absolute inset-0 rounded-full bg-chilli"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{c.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="wrap mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-16">
        <div className="hidden lg:block">
          <div className="sticky top-[calc(var(--header)+6rem)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={cat.cover}
                initial={{ rotate: -90, scale: 0.7, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 60, scale: 0.7, opacity: 0 }}
                transition={{ duration: 0.28 }}
              >
                <Bowl img={cat.cover} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div>
          <h3 className="text-3xl leading-none">{cat.name}</h3>
          <motion.ul key={id} initial={{ y: 18 }} animate={{ y: 0 }} className="mt-5 border-b border-stone/20">
            {cat.items.map((i) => {
              const n = order.filter((o) => o.code === i.code).length
              return (
                <li key={i.code} className="flex items-start gap-4 border-t border-stone/20 py-4">
                  <div className="min-w-0 grow">
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="text-lg leading-tight font-bold">
                        {i.name}{' '}
                        {i.ko && (
                          <span lang="ko" className="font-display font-normal whitespace-nowrap text-chilli">
                            {i.ko}
                          </span>
                        )}
                      </h4>
                      <p className="font-bold tabular-nums">{money(i.price)}</p>
                    </div>
                    <p className="mt-1 max-w-[56ch] text-base leading-snug text-soft">{i.text}</p>
                    {i.img && (
                      <button
                        type="button"
                        disabled={full}
                        onClick={() => add(i.code)}
                        aria-label={`Add ${i.name} to your table`}
                        className="mt-1 min-h-11 text-left font-semibold text-chilli underline decoration-2 underline-offset-4 disabled:text-soft disabled:no-underline"
                      >
                        {full ? 'Your table is full' : n ? `On your table: ${n}. Add another` : 'Add to your table'}
                      </button>
                    )}
                  </div>
                  {i.img && (
                    <img src={`/images/${i.img}.webp`} alt="" loading="lazy" className="size-16 shrink-0 rounded-full sm:size-24" />
                  )}
                </li>
              )
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
