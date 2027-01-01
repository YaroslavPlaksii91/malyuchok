/* The light body of a page. The layout drops its own sheet when a page has this one */
export function PageSheet({ children }: { children: React.ReactNode }) {
  return (
    <div className="page-sheet relative overflow-clip rounded-t-3xl bg-background pt-8 pb-30 md:rounded-t-4xl md:pt-11">
      <div className="page-container flex flex-col gap-8">{children}</div>
    </div>
  )
}
