import Image from 'next/image'

interface LogoProps {
  className?: string
}

export function Logo({ className = 'h-9 md:h-[56px] w-auto' }: LogoProps) {
  return (
    <Image src="/logo.png" alt="Малючок" width={773} height={260} priority className={className} />
  )
}
