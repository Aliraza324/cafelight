import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { money, whatsapp } from '../data/cafe.js'
import { DISHES, dishByCode, MAX } from '../data/menu.js'
import { Bowl, Button } from './ui.jsx'



// Fewer dishes, bigger bowls. Widths leave room for the row gap.
const size = (n) => (n <= 2 ? 'w-[47%]' : n <= 4 ? 'w-[45%]' : n <= 6 ? 'w-[31%]' : 'w-[30%]')

function Spoon() {
  return (
    <svg viewBox="0 0 40 300" className="h-full" aria-hidden="true">
      <ellipse cx="11" cy="30" rx="10" ry="19" fill="#e9e4dc" />
      <ellipse cx="10" cy="28" rx="6" ry="13" fill="#c9c1b5" />
      <path d="M9 47h4l1 248h-6z" fill="#e9e4dc" />
      <path d="M26 6h3l1 289h-5zM34 6h3l1 289h-5z" fill="#e9e4dc" />
    </svg>
  )
}

export default function Table({ order, add, remove }) {
  const [dineIn, setDineIn] = useState(true)
  const items = order.map(({ code, key }) => ({ ...dishByCode[code], key }))
  const food = items.reduce((sum, i) => sum + i.price, 0)
  const service = dineIn ? Math.round(food * 10) / 100 : 0
  const total = food + service
  const full = order.length >= MAX
  const count = (code) => order.filter((o) => o.code === code).length

  const lines = [...new Set(order.map((o) => o.code))].map(
    (code) => `${count(code)} x ${dishByCode[code].name} (${code})`,
  )
  const message = `Hi Cafe LightHouse, we'd like to ${dineIn ? 'dine in' : 'take away'}:\n${lines.join('\n')}\nTotal about S${money(total)}`

  return (
    <section id="table" className="overflow-x-clip bg-chilli py-16 text-white sm:py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 className="title">Set your table</h2>
          <p className="max-w-[46ch] text-lg">
            Korean food is made for the middle of the table. Tap a dish to put it down, tap the bowl to take it away.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10">
          <div className="lg:sticky lg:top-[calc(var(--header)+1.5rem)] lg:self-start">
            <div className="planks relative flex aspect-square items-center justify-center rounded-[2rem] px-[9%] py-[5%] shadow-[0_18px_0_#7d0f0a] sm:rounded-[2.75rem]">
              <div className="absolute inset-y-[32%] left-[1.5%] opacity-90">
                <Spoon />
              </div>
              <div className="absolute inset-y-[32%] right-[1.5%] opacity-90">
                <Spoon />
              </div>
              <ul aria-label="On your table" className="flex w-full flex-wrap items-center justify-center gap-[3%]">
                <AnimatePresence mode="popLayout" initial={false}>
                  {items.map((i, n) => (
                    <motion.li
                      key={i.key}
                      layout
                      initial={{ scale: 1.6, opacity: 0, y: -90, rotate: -40 }}
                      animate={{ scale: 1, opacity: 1, y: 0, rotate: (n % 3) * 14 - 14 }}
                      exit={{ scale: 0.4, opacity: 0, transition: { duration: 0.18 } }}
                      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                      className={size(items.length)}
                    >
                      <button
                        type="button"
                        onClick={() => remove(i.key)}
                        aria-label={`Take ${i.name} off the table`}
                        className="block w-full rounded-full text-stone"
                      >
                        <Bowl img={i.img} rim={i.rim} />
                      </button>
                    </motion.li>
                  ))}
                </AnimatePresence>
                {!items.length && (
                  <li className="max-w-[14ch] text-center font-display text-2xl leading-tight text-stone sm:text-4xl">
                    The table’s clear. Add a dish.
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="max-lg:mt-4">
            <ul className="no-bar flex snap-x gap-3 overflow-x-auto max-lg:-mx-[clamp(1rem,4.5vw,4rem)] max-lg:px-[clamp(1rem,4.5vw,4rem)] max-lg:pb-2 lg:grid lg:grid-cols-2 lg:gap-2.5">
              {DISHES.map((i) => {
                const n = count(i.code)
                return (
                  <li key={i.code} className="shrink-0 snap-start scroll-ml-4 max-lg:w-44">
                    <button
                      type="button"
                      disabled={full}
                      onClick={() => add(i.code)}
                      aria-label={`Add ${i.name}, ${money(i.price)}${n ? `, ${n} on the table` : ''}`}
                      className={`flex size-full items-center gap-3 rounded-2xl p-2.5 text-left transition-colors disabled:cursor-not-allowed max-lg:flex-col max-lg:items-start ${n ? 'bg-mustard text-stone' : 'bg-deep hover:bg-[#6f0806]'}`}
                    >
                      <img
                        src={`/images/${i.img}.webp`}
                        alt=""
                        loading="lazy"
                        className="size-14 shrink-0 rounded-full max-lg:size-20"
                      />
                      <span className="min-w-0 grow">
                        <span className="block leading-tight font-bold">{i.name}</span>
                        <span className="tabular-nums">{money(i.price)}</span>
                        {n > 1 && <span className="font-bold"> × {n}</span>}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>

            <div className="mt-6 rounded-3xl bg-white p-5 text-stone sm:p-7">
              <div className="flex rounded-full bg-butter p-1" role="group" aria-label="Dine in or takeaway">
                {[
                  ['Dine in', true],
                  ['Takeaway', false],
                ].map(([label, value]) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={dineIn === value}
                    onClick={() => setDineIn(value)}
                    className="relative min-h-11 flex-1 rounded-full font-bold"
                  >
                    {dineIn === value && (
                      <motion.span
                        layoutId="dine"
                        className="absolute inset-0 rounded-full bg-mustard"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative">{label}</span>
                  </button>
                ))}
              </div>
              <dl className="mt-5 grid grid-cols-[1fr_auto] gap-y-1.5 tabular-nums">
                <dt>
                  {items.length} {items.length === 1 ? 'dish' : 'dishes'}
                </dt>
                <dd className="text-right">{money(food)}</dd>
                <dt>{dineIn ? 'Service charge, 10%' : 'No service charge'}</dt>
                <dd className="text-right">{money(service)}</dd>
                <dt>GST</dt>
                <dd className="text-right">None</dd>
              </dl>
              <div className="mt-4 flex items-baseline justify-between border-t-2 border-stone pt-4" aria-live="polite">
                <span className="font-bold">Total</span>
                <motion.span
                  key={total}
                  initial={{ y: -8 }}
                  animate={{ y: 0 }}
                  className="font-display text-4xl leading-none text-chilli tabular-nums sm:text-5xl"
                >
                  {money(total)}
                </motion.span>
              </div>
              {full && <p className="mt-3 font-semibold">That’s a full table. Take a bowl away to add another.</p>}
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {items.length > 0 && <Button href={whatsapp(message)}>Send on WhatsApp</Button>}
                <Button href="#book" look="mustard" className="hover:!bg-butter">
                  Book a table
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
