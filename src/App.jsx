import { useState } from 'react'
import { MotionConfig } from 'motion/react'
import Book from './components/Book.jsx'
import Catering from './components/Catering.jsx'
import Dishes from './components/Dishes.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import House from './components/House.jsx'
import Menu from './components/Menu.jsx'
import Table from './components/Table.jsx'
import Visit from './components/Visit.jsx'
import { MAX } from './data/menu.js'

const START = ['S4', 'P3', 'R1', 'N4'].map((code) => ({ code, key: code }))

export default function App() {
  const [order, setOrder] = useState(START)
  const add = (code) => setOrder((o) => (o.length < MAX ? [...o, { code, key: `${code}-${Date.now()}-${o.length}` }] : o))
  const remove = (key) => setOrder((o) => o.filter((i) => i.key !== key))

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <Table order={order} add={add} remove={remove} />
        <Dishes />
        <Menu order={order} add={add} />
        <House />
        <Catering />
        <Book />
        <Visit />
      </main>
    </MotionConfig>
  )
}
