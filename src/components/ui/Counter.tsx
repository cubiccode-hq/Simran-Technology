import { useCountUp } from '@/hooks/useCountUp'
import { cn } from '@/lib/utils'

interface CounterProps {
  value: number
  prefix?: string
  suffix?: string
  className?: string
}

/** Number that animates from 0 on first scroll-in. */
export function Counter({ value, prefix = '', suffix = '', className }: CounterProps) {
  const { ref, value: current } = useCountUp(value)
  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      <span aria-hidden="true">
        {prefix}
        {current.toLocaleString('en-IN')}
        {suffix}
      </span>
      <span className="sr-only">
        {prefix}
        {value.toLocaleString('en-IN')}
        {suffix}
      </span>
    </span>
  )
}
