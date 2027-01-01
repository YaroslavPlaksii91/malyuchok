function SocialIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-6.5"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export function FacebookIcon() {
  return (
    <SocialIcon>
      <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5z" />
    </SocialIcon>
  )
}

export function InstagramIcon() {
  return (
    <SocialIcon>
      <rect x="4" y="4" width="16" height="16" rx="5" />
      <circle cx="12" cy="12" r="3.7" />
      <path d="M16.6 7.4h.01" />
    </SocialIcon>
  )
}

export function TikTokIcon() {
  return (
    <SocialIcon>
      <path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.3 2.8 2 4.5 5 4.8" />
    </SocialIcon>
  )
}
