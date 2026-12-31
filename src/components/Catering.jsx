import { useState } from 'react'
import { motion } from 'motion/react'
import { money, whatsapp } from '../data/cafe.js'
import { SETS } from '../data/menu.js'
import { Button } from './ui.jsx'

export default function Catering() {
  const [pick, setPick] = useState(1)
  const [wanted, setWanted] = useState(30)
  const set = SETS[pick]
  const qty = Math.max(wanted, set.min)
  const message = `Hi Cafe LightHouse, I'd like to order ${qty} x ${set.name} (about S${money(qty * set.price)}). Date and delivery details: `

  return (
    <section id="catering" className="bg-stone py-16 text-white sm:py-24">
      <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="title text-mustard">Lunch for the whole office</h2>
          <p className="mt-5 max-w-[44ch] text-lg">
            Gimbap sets and dosirak lunchboxes, packed fresh for meetings and group events. Order at least 48 hours
            ahead.
          </p>
          <div className="mt-9">
            <label htmlFor="sets" className="flex items-baseline justify-between gap-4 text-lg font-semibold">
              How many sets?
              <span className="font-display text-4xl font-normal text-mustard tabular-nums">{qty}</span>
            </label>
            <input
              id="sets"
              type="range"
              min={set.min}
              max="150"
              value={qty}
              onChange={(e) => setWanted(Number(e.target.value))}
              className="mt-2 h-11 w-full accent-mustard"
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-white/25 pt-5">
            <p aria-live="polite">
              <span className="block text-base">Estimated total</span>
              <span className="font-display text-4xl leading-tight tabular-nums">{money(qty * set.price)}</span>
            </p>
            <Button href={whatsapp(message)} look="mustard">
              Ask on WhatsApp
            </Button>
          </div>
        </div>

        <div role="group" aria-label="Choose a set" className="grid content-start gap-3">
          {SETS.map((s, n) => (
            <button
              key={s.name}
              type="button"
              aria-pressed={n === pick}
              onClick={() => setPick(n)}
              className={`relative isolate rounded-3xl p-5 text-left transition-colors ${n === pick ? 'text-stone' : 'bg-white/10 hover:bg-white/15'}`}
            >
              {n === pick && (
                <motion.span
                  layoutId="set"
                  className="absolute inset-0 -z-10 rounded-3xl bg-mustard"
                  transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                />
              )}
              <span className="flex items-baseline justify-between gap-4">
                <span className="font-display text-xl leading-tight sm:text-2xl">{s.name}</span>
                <span className="font-bold tabular-nums">{money(s.price)}</span>
              </span>
              <span className="mt-1.5 block leading-snug">
                {s.text}
                {s.min > 1 && `. Minimum ${s.min} sets`}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
