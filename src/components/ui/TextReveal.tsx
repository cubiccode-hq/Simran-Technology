import type { ElementType } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { stagger, textChild, viewportOnce } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface TextRevealProps {
  text: string
  className?: string
  as?: ElementType
  /** Animate whole words (default) or individual letters. */
  by?: 'word' | 'letter'
  delay?: number
  gap?: number
  /** Words listed here get the amber gradient treatment. */
  highlight?: string[]
}

/**
 * Masked per-word (or per-letter) rise. Each unit sits inside an
 * overflow-hidden span so the text appears to lift off a hard edge.
 */
export function TextReveal({
  text,
  className,
  as = 'h2',
  by = 'word',
  delay = 0,
  gap = 0.055,
  highlight = [],
}: TextRevealProps) {
  const reduce = !!useReducedMotion()
  const Tag = motion[as as keyof typeof motion] as typeof motion.h2
  const child = textChild(reduce)
  const highlightSet = new Set(highlight.map((w) => w.toLowerCase()))

  const words = text.split(' ')

  return (
    <Tag
      className={cn(className)}
      variants={stagger(by === 'letter' ? gap * 0.35 : gap, delay)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      aria-label={text}
    >
      {words.map((word, wi) => {
        const isHot = highlightSet.has(word.toLowerCase().replace(/[^a-z0-9]/gi, ''))
        return (
          <span
            key={`${word}-${wi}`}
            className="inline-block overflow-hidden align-bottom"
            aria-hidden="true"
            style={{ paddingBottom: '0.12em', marginBottom: '-0.12em' }}
          >
            {by === 'word' ? (
              <motion.span
                variants={child}
                className={cn('inline-block', isHot && 'text-accent')}
              >
                {word}
                {wi < words.length - 1 ? ' ' : ''}
              </motion.span>
            ) : (
              <span className={cn('inline-block', isHot && 'text-accent')}>
                {word.split('').map((ch, ci) => (
                  <motion.span key={`${ch}-${ci}`} variants={child} className="inline-block">
                    {ch}
                  </motion.span>
                ))}
                {wi < words.length - 1 ? ' ' : ''}
              </span>
            )}
          </span>
        )
      })}
    </Tag>
  )
}
