import { motion } from 'motion/react'

const RIMS = {
  stone: 'bg-[radial-gradient(circle_at_35%_25%,#5a4d46,#211a17_60%)]',
  brass: 'bg-[radial-gradient(circle_at_35%_25%,#f3dca0,#b0853a_65%)]',
  plate: 'bg-[radial-gradient(circle_at_35%_25%,#fff,#d9d2ca_85%)]',
}

// A dish seen from above, set in its own bowl.
export function Bowl({ img, rim = 'stone', alt = '', eager, className = '' }) {
  return (
    <span className={`block aspect-square rounded-full p-[5%] shadow-[0_14px_22px_-6px_#2a12066b] ${RIMS[rim]} ${className}`}>
      <img
        src={`/images/${img}.webp`}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        draggable="false"
        className="size-full rounded-full"
      />
    </span>
  )
}

const LOOKS = {
  stone: 'bg-stone text-white hover:bg-deep',
  mustard: 'bg-mustard text-stone hover:bg-white',
  white: 'bg-white text-stone hover:bg-butter',
}

export function Button({ look = 'stone', className = '', ...props }) {
  const Tag = props.href ? motion.a : motion.button
  return (
    <Tag
      whileTap={{ scale: 0.96 }}
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-6 py-2.5 max-[359px]:px-4 text-center leading-tight font-bold transition-colors ${LOOKS[look]} ${className}`}
      {...(props.href?.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
      {...props}
    />
  )
}

export function Out({ href, className = 'link font-semibold', children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  )
}

// Lifts into place as it scrolls in. Never hidden, so nothing depends on it.
export function Rise({ children, className, delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ y: 36 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ type: 'spring', stiffness: 120, damping: 20, delay }}
    >
      {children}
    </motion.div>
  )
}
