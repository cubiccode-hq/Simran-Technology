import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import { TextReveal } from './TextReveal'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  kicker: string
  title: string
  /** Words in `title` to paint with the brand accent. */
  highlight?: string[]
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
  as?: 'h2' | 'h3'
}

export function SectionHeading({
  kicker,
  title,
  highlight,
  description,
  align = 'left',
  className,
  as = 'h2',
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <div className={cn('flex flex-col', centered && 'items-center text-center', className)}>
      <Reveal kind="up" distance={16}>
        <div className={cn('flex items-center gap-4', centered && 'justify-center')}>
          <span className="kicker inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="h-0.5 w-7 rounded-full bg-brand-500" />
            {kicker}
          </span>
        </div>
      </Reveal>

      <TextReveal
        as={as}
        text={title}
        highlight={highlight}
        delay={0.06}
        className={cn('mt-5 text-h2 text-balance', centered && 'mx-auto')}
      />

      {description && (
        <Reveal kind="up" delay={0.16} distance={18}>
          <div
            className={cn('mt-6 text-lead leading-[1.65] text-ink-600 measure', centered && 'mx-auto')}
          >
            {description}
          </div>
        </Reveal>
      )}

      {/* Hairline that closes the heading block, as a rule closes a manual head */}
      <Reveal kind="fade" delay={0.24}>
        <div className={cn('rule-fade mt-8 w-full', centered ? 'mx-auto max-w-md' : 'max-w-xs')} />
      </Reveal>
    </div>
  )
}
