import { EMAIL, MAP, PHONE, SOCIAL, TEL } from '../data/cafe.js'
import { Button, Out } from './ui.jsx'

const FACTS = [
  ['Lunch', '11am to 3pm, every day'],
  ['Dinner', '5pm to 10pm, every day'],
  ['Public holidays', 'Open as usual'],
  ['Nearest MRT', 'Great World, Havelock or Tiong Bahru'],
  ['Pets', 'Welcome at the outdoor tables'],
  ['Halal', 'No, we are not halal-certified'],
]

export default function Visit() {
  return (
    <>
      <section id="visit" className="bg-butter py-16 sm:py-24">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="title text-chilli">77 Indus Road</h2>
            <p className="mt-4 text-xl">#01-525 Indus Garden, Singapore 160077</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={MAP}>Get directions</Button>
              <a href={TEL} className="link py-2 font-semibold">
                Call {PHONE}
              </a>
            </div>
          </div>
          <dl className="border-b border-stone/25">
            {FACTS.map(([k, v]) => (
              <div key={k} className="grid gap-x-6 border-t border-stone/25 py-3.5 min-[400px]:grid-cols-[9rem_1fr]">
                <dt className="font-bold">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <footer className="bg-stone pt-14 pb-10 text-white">
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-8">
            <div className="flex items-center gap-4">
              <span className="grid size-20 shrink-0 place-items-center rounded-full bg-mustard">
                <img src="/images/logo.png" alt="" loading="lazy" className="w-14" />
              </span>
              <p className="font-display text-2xl leading-none sm:text-4xl">Cafe LightHouse</p>
            </div>
            <ul className="flex flex-wrap gap-x-6">
              {SOCIAL.map(([name, href]) => (
                <li key={name}>
                  <Out href={href} className="link inline-block py-2.5 font-semibold">
                    {name}
                  </Out>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-6">
            <a href={`mailto:${EMAIL}`} className="link inline-block py-2 font-semibold [overflow-wrap:anywhere]">
              {EMAIL}
            </a>
          </p>
          <p className="mt-8 border-t border-white/25 pt-6 text-base text-white/80">
            Design concept, not the official website. Logo, photos and menu belong to Cafe LightHouse.
          </p>
        </div>
      </footer>
    </>
  )
}
