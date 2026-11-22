import { ArrowDownIcon } from "lucide-react"

import { MergedIcons } from "@/components/landing/merged-icons"
import { cn } from "@/lib/utils"

export function MergeAnnouncement({ className }: { className?: string }) {
  return (
    <a
      href="#peepochat"
      className={cn(
        "group relative inline-flex max-w-full items-center gap-3 rounded-full py-1.5 pr-4 pl-1.5 text-left",
        "border border-transparent [background:linear-gradient(#0a0610,#0a0610)_padding-box,linear-gradient(90deg,#6E11B0,#5FBE5F)_border-box]",
        "shadow-[0_0_40px_-12px_#5FBE5F80,0_0_40px_-16px_#6E11B0]",
        "transition-shadow hover:shadow-[0_0_48px_-10px_#5FBE5FA0,0_0_40px_-14px_#6E11B0]",
        "focus-visible:ring-2 focus-visible:ring-[#5FBE5F]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:outline-none",
        "animate-in duration-700 fill-mode-both fade-in",
        className
      )}
    >
      <MergedIcons animated className="-my-3 -ml-3" />
      <span className="flex min-w-0 flex-col leading-tight sm:flex-row sm:items-center sm:gap-3">
        <span className="text-sm font-medium text-white sm:text-[0.95rem]">
          Chatvoice is merging into Peepochat
        </span>
        <span className="inline-flex items-center gap-1 text-sm text-[#5FBE5F] group-hover:underline group-hover:underline-offset-4">
          Learn more
          <ArrowDownIcon className="size-3.5" aria-hidden />
        </span>
      </span>
    </a>
  )
}
