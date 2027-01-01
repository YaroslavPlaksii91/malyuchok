import { cn } from '@/lib/utils'

const TONES = { night: 'bg-night', linen: 'bg-background', sand: 'bg-sand' }

interface Props {
  tone: keyof typeof TONES
  /* Tone of the section above, it shows behind the rounded corners */
  after: keyof typeof TONES
  className?: string
  children: React.ReactNode
}

export function PageSection({ tone, after, className, children }: Props) {
  return (
    <section className={TONES[after]}>
      <div className={cn('rounded-t-3xl py-12 md:rounded-t-4xl md:py-18', TONES[tone], className)}>
        <div className="page-container">{children}</div>
      </div>
    </section>
  )
}
