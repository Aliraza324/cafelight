import { useState } from 'react'
import { motion } from 'motion/react'
import { addDays, CALENDLY, formatDay, PHONE, singaporeNow, TEL, whatsapp } from '../data/cafe.js'
import { Button } from './ui.jsx'

export default function Book() {
  const [days] = useState(() => Array.from({ length: 14 }, (_, n) => addDays(singaporeNow().iso, n)))
  const [day, setDay] = useState(days[1])
  const url = `${CALENDLY}?month=${day.slice(0, 7)}&date=${day}`
  const long = formatDay(day, { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <section id="book" className="bg-chilli py-16 text-white sm:py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 className="title">Which day suits you?</h2>
          <p className="max-w-[44ch] text-lg">
            Pick a day, then choose a time on our booking page. Bookings need 4 hours’ notice and are confirmed as soon as you submit. Sooner
            than that? <a href={TEL} className="link font-semibold">Call {PHONE}</a>.
          </p>
        </div>

        <div role="group" aria-label="Choose a day" className="mt-9 grid grid-cols-4 gap-2 min-[400px]:grid-cols-5 sm:grid-cols-7 sm:gap-3">
          {days.map((d, n) => (
            <motion.button
              key={d}
              type="button"
              whileTap={{ scale: 0.94 }}
              aria-pressed={d === day}
              aria-label={formatDay(d, { weekday: 'long', day: 'numeric', month: 'long' })}
              onClick={() => setDay(d)}
              className={`rounded-2xl py-3 text-center transition-colors ${n >= 12 ? 'max-[399px]:hidden' : ''} ${n >= 10 ? 'min-[400px]:max-sm:hidden' : ''} ${d === day ? 'bg-mustard text-stone' : 'bg-deep hover:bg-[#6f0806]'}`}
            >
              <span className="block text-base leading-tight font-semibold">
                {n === 0 ? 'Today' : formatDay(d, { weekday: 'short' })}
              </span>
              <span className="block font-display text-3xl leading-tight sm:text-4xl">{Number(d.slice(8))}</span>
              <span className="block text-base leading-tight">{formatDay(d, { month: 'short' })}</span>
            </motion.button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-3xl bg-mustard p-5 text-stone sm:p-8">
          <motion.p
            key={day}
            initial={{ y: 12 }}
            animate={{ y: 0 }}
            aria-live="polite"
            className="font-display text-3xl leading-none sm:text-5xl"
          >
            {long}
          </motion.p>
          <div className="flex flex-wrap items-center gap-3">
            <Button href={url}>See live times</Button>
            <Button
              look="white"
              href={whatsapp(`Hi Cafe LightHouse, I'd like to book a table on ${long}. Time and number of people: `)}
            >
              Ask on WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
