import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface MarqueeProps {
  children: ReactNode
  className?: string
  /** Seconds for one full loop. */
  duration?: number
  reverse?: boolean
  /** Fade the left/right edges into the background. */
  fade?: boolean
}

/**
 * CSS-only infinite marquee. The track is duplicated and translated -50%,
 * so the seam is invisible. Pauses on hover and honours reduced motion
 * (the keyframes are neutralised globally in index.css).
 */
export function Marquee({ children, className, duration = 42, reverse = false, fade = true }: MarqueeProps) {
  return (
    <div
      className={cn('group relative overflow-hidden', className)}
      style={
        fade
          ? {
              maskImage:
                'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)',
            }
          : undefined
      }
    >
      <div
        className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]"
        style={
          {
            '--marquee-duration': `${duration}s`,
            animationDirection: reverse ? 'reverse' : 'normal',
          } as React.CSSProperties
        }
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
