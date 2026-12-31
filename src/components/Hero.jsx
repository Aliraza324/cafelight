import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { openStatus, singaporeNow } from '../data/cafe.js'
import { Bowl, Button } from './ui.jsx'

// Side dishes around the bibimbap. Positions are percentages of the square stage.
const SIDES = [
  { img: 'tteokbokki', rim: 'stone', at: 'left-[-3%] top-[3%] w-[30%]', drift: -70, turn: -50 },
  { img: 'gimbap', rim: 'plate', at: 'right-[-9%] top-[-7%] w-[37%]', drift: -130, turn: 40 },
  { img: 'naengmyeon', rim: 'brass', at: 'left-[-10%] bottom-[-3%] w-[37%]', drift: -40, turn: 60 },
  { img: 'kimchi-pancake', rim: 'plate', at: 'right-[-7%] bottom-[-9%] w-[41%]', drift: -100, turn: -40 },
]

function Side({ img, rim, at, drift, turn, progress, order }) {
  const y = useTransform(progress, [0, 1], [0, drift])
  const rotate = useTransform(progress, [0, 1], [0, turn])
  return (
    <motion.div style={{ y, rotate }} className={`absolute ${at}`}>
      <motion.div
        initial={{ scale: 0.6, y: -60 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 170, damping: 15, delay: 0.12 + order * 0.09 }}
      >
        <Bowl img={img} rim={rim} eager />
      </motion.div>
    </motion.div>
  )
}

function Status() {
  const [status, setStatus] = useState(() => openStatus(singaporeNow()))
  useEffect(() => {
    const id = setInterval(() => setStatus(openStatus(singaporeNow())), 30_000)
    return () => clearInterval(id)
  }, [])
  return (
    <p className="flex items-center gap-2.5 font-semibold">
      <span className={`size-3 shrink-0 rounded-full border-2 border-stone ${status.open ? 'bg-chilli' : ''}`} />
      {status.text}
    </p>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })
  const progress = useTransform(smooth, (v) => (still ? 0 : v))
  const rotate = useTransform(progress, [0, 1], [0, 110])

  return (
    <section id="top" ref={ref} className="overflow-hidden bg-mustard">
      <div className="wrap grid grid-cols-1 items-center gap-x-8 gap-y-12 pt-7 pb-14 sm:pt-12 lg:min-h-[calc(100svh-var(--header))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:py-14">
        <div className="relative z-10">
          <h1 className="text-[clamp(2rem,11.4vw,5.5rem)] leading-[0.94] text-deep lg:text-[clamp(3rem,4.9vw,4.5rem)]">
            <span className="whitespace-nowrap">Home-cooked</span> Korean on Indus Road
          </h1>
          <p className="mt-5 max-w-[36ch] text-lg leading-normal sm:text-xl">
            Stone bowls, stews and gimbap from a family kitchen near Great World and Tiong Bahru. Open every day of the
            year.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button href="#book">Book a table</Button>
            <Button href="#table" look="white">
              Set your table
            </Button>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-8 gap-y-2 lg:flex-col">
            <Status />
            <p className="font-semibold">4.7 out of 5 from 542 Google reviews</p>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-[min(100%,36rem)] lg:w-full lg:max-w-[min(41rem,calc(100svh-9rem))]">
          {SIDES.map((s, order) => (
            <Side key={s.img} {...s} order={order} progress={progress} />
          ))}
          <motion.div style={{ rotate }} className="absolute inset-[13%]">
            <motion.div
              initial={{ scale: 0.8, rotate: -70 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 70, damping: 15 }}
            >
              <Bowl
                img="bibimbap"
                eager
                alt="Light House bibimbap from above: fried egg, lettuce, carrot, spinach, mushroom and bean sprouts in a black stone bowl"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
