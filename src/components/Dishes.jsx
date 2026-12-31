import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Bowl } from './ui.jsx'

const PANELS = [
  {
    name: 'Samgyetang',
    ko: '삼계탕',
    price: '$24.90',
    text: 'Ginseng chicken soup, simmered with four-year-old Korean ginseng, astragalus, jujubes and over 30 herbs.',
    bg: 'bg-mustard',
    ink: 'text-deep',
    alt: 'Samgyetang in a black stone pot, topped with jujubes, ginseng and spring onion',
    cut: 'samgyetang-cut',
    w: 'max-w-[44rem]',
  },
  {
    name: 'Beef bulgogi',
    ko: '소불고기',
    price: '$17.90',
    text: 'Thinly sliced beef in soy garlic, sesame oil and Korean pear. It arrives on a sizzling plate with steamed rice.',
    bg: 'bg-butter',
    ink: 'text-chilli',
    alt: 'Beef bulgogi on a sizzling plate with a small black bowl of rice',
    cut: 'bulgogi-cut',
    w: 'max-w-[35rem]',
  },
  {
    name: 'Strawberry bingsoo',
    ko: '딸기빙수',
    price: '$15.90',
    text: 'Shaved milk snow with fresh strawberries, slow-cooked red bean, chewy chapssal tteok and injeolmi powder.',
    bg: 'bg-stone text-white',
    ink: 'text-mustard',
    alt: 'Strawberry bingsoo from above, ringed with strawberries and rice cake',
    bowl: 'strawberry',
    w: 'max-w-[25rem]',
  },
]

function Panel({ p }) {
  const ref = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] })
  const x = useTransform(scrollYProgress, (v) => (still || p.bowl ? 0 : (1 - v) * 180))
  const rotate = useTransform(scrollYProgress, (v) => (still ? 0 : p.bowl ? (v - 1) * 160 : (1 - v) * 9))
  return (
    // The outer box stays in normal flow so its scroll position can be measured.
    <div ref={ref} className="lg:h-[calc(100svh-var(--header))] lg:min-h-[34rem]">
      <article className={`flex h-full items-center overflow-hidden ${p.bg}`}>
        <div className="wrap grid grid-cols-1 items-center gap-8 py-14 sm:grid-cols-2 lg:gap-14 lg:py-8">
          <div>
            <h3 className={`text-[clamp(2.5rem,1.4rem+4.6vw,5.5rem)] leading-[0.94] ${p.ink}`}>
              {p.name}
              <span lang="ko" className="mt-3 block text-[0.5em] leading-none">
                {p.ko}
              </span>
            </h3>
            <p className="mt-5 max-w-[40ch] text-lg">{p.text}</p>
            <p className="mt-4 font-display text-3xl">{p.price}</p>
          </div>
          <motion.div style={{ x, rotate }} className={`mx-auto w-full max-sm:max-w-[20rem] ${p.w}`}>
            {p.bowl ? (
              <Bowl img={p.bowl} rim="brass" alt={p.alt} />
            ) : (
              <img src={`/images/${p.cut}.webp`} alt={p.alt} loading="lazy" className="w-full" />
            )}
          </motion.div>
        </div>
      </article>
    </div>
  )
}

export default function Dishes() {
  return (
    <section aria-label="Three to try first" className="overflow-x-clip">
      {PANELS.map((p) => (
        <div key={p.name} className="lg:sticky lg:top-(--header)">
          <Panel p={p} />
        </div>
      ))}
    </section>
  )
}
