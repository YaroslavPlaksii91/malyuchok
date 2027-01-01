import { FacebookIcon, InstagramIcon, TikTokIcon } from '@/components/icons/SocialIcons'
import type { SiteSetting } from '@/payload-types'

type Props = Partial<Pick<SiteSetting, 'facebook' | 'instagram' | 'tiktok'>>

export function SocialLinks({ facebook, instagram, tiktok }: Props) {
  const links = [
    { label: 'Facebook', href: facebook, icon: <FacebookIcon /> },
    { label: 'Instagram', href: instagram, icon: <InstagramIcon /> },
    { label: 'TikTok', href: tiktok, icon: <TikTokIcon /> },
  ].filter(({ href }) => href)

  if (!links.length) return null

  return (
    <div className="flex gap-2.5">
      {links.map(({ label, href, icon }) => (
        <a
          key={label}
          href={href!}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="flex h-12 w-13 items-center justify-center rounded-full bg-night-raised text-primary hover:bg-night-control"
        >
          {icon}
        </a>
      ))}
    </div>
  )
}
