import { Out, Rise } from './ui.jsx'

const PHOTOS = [
  ['candle', 'A small clay house with a tiled roof, painted with the words Light House', 'The little clay Light House'],
  ['front', 'The red shopfront with folding glass doors open to the dining room', 'Doors open on Indus Road'],
  ['mural', 'A mustard yellow wall painted with a Korean village and tiled roofs', 'The village mural inside'],
  ['sign', 'The lit Cafe Light House sign above the entrance at dusk', 'Lights on for dinner'],
]

export default function House() {
  return (
    <section id="house" className="bg-mustard py-16 sm:py-24">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <h2 className="title text-deep">Named after a family motto</h2>
          <div className="space-y-4 text-lg">
            <p>
              Cafe LightHouse was started by a family from Korea. The name comes from the motto they live by: filling
              our house with light and brightness.
            </p>
            <p>
              Sit inside in the air-con, or bring the dog and take a table outside. As covered by{' '}
              <Out href="https://eatbook.sg/best-gimbap-singapore/">Eatbook’s 10 best gimbap spots</Out> and{' '}
              <Out href="https://danielfooddiary.com/2025/02/25/cafelighthouse/">DanielFoodDiary</Out>.
            </p>
          </div>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-5 lg:grid-cols-4">
          {PHOTOS.map(([img, alt, caption], n) => (
            <li key={img} className={n % 2 ? 'mt-6 sm:mt-10' : ''}>
              <Rise delay={n * 0.05}>
                <figure>
                  <img
                    src={`/images/${img}.webp`}
                    alt={alt}
                    loading="lazy"
                    className="aspect-[5/6] w-full rounded-t-full object-cover"
                  />
                  <figcaption className="mt-3 text-base leading-snug font-semibold">{caption}</figcaption>
                </figure>
              </Rise>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
