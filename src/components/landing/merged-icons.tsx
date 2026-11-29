import chatvoiceIconSrc from "/branding/appicon.png"
import peepochatIconSrc from "/branding/peepochat-appicon.png"
import { cn } from "@/lib/utils"

export function MergedIcons({
  animated = false,
  className,
}: {
  animated?: boolean
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={cn("merge-slot", !animated && "is-static", className)}
    >
      <img src={chatvoiceIconSrc} alt="" className="merge-chatvoice" />
      {animated && <span className="merge-ripple" />}
      <img src={peepochatIconSrc} alt="" className="merge-peepochat" />
    </span>
  )
}
