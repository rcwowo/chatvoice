import { XIcon } from "lucide-react"

import peepochatIconSrc from "/branding/peepochat-appicon.png"
import { Button } from "@/components/ui/button"

export function SunsetBanner({
  onLearnMore,
  onDismiss,
}: {
  onLearnMore: () => void
  onDismiss: () => void
}) {
  return (
    <div
      role="region"
      aria-label="Chatvoice is merging into Peepochat"
      className="flex shrink-0 items-center gap-3 border-b border-primary/20 bg-primary/8 px-4 py-1.5 text-sm"
    >
      <img src={peepochatIconSrc} alt="" className="size-6 shrink-0" />
      <p className="min-w-0 flex-1 truncate">
        <span className="font-medium">
          Chatvoice is merging into Peepochat.
        </span>
        <span className="hidden text-muted-foreground sm:inline">
          {" "}
          Your voices and settings can come with you.
        </span>
      </p>
      <Button size="sm" variant="outline" onClick={onLearnMore}>
        Learn more
      </Button>
      <Button
        size="icon-sm"
        variant="ghost"
        onClick={onDismiss}
        aria-label="Dismiss notice"
        title="Dismiss"
        className="-mr-2"
      >
        <XIcon />
      </Button>
    </div>
  )
}
