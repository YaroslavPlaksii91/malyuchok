interface LogoProps {
  className?: string
}

export function Logo({ className = 'h-9 md:h-[56px] w-auto' }: LogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/logo.png" alt="Малючок" className={className} />
  )
}
