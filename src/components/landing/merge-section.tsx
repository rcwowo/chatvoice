import * as React from "react"
import {
  CheckIcon,
  CloudDownloadIcon,
  ExternalLinkIcon,
  LoaderCircleIcon,
} from "lucide-react"
import { toast } from "sonner"

import { MergedIcons } from "@/components/landing/merged-icons"
import {
  downloadChatvoiceBackup,
  hasLocalChatvoiceData,
  PEEPOCHAT_IMPORT_URL,
} from "@/lib/sunset"
import { cn } from "@/lib/utils"

const CARRIED_OVER = [
  "Voice profiles and per-chatter voices",
  "The speech queue and playback controls",
  "Sound effects in messages",
  "Chat commands for mods and viewers",
] as const

const PEEPOCHAT_FEATURES = [
  "Keep several channels open side by side in splits",
  "Get pinged for mentions and keywords, and when channels go live",
  "See BetterTTV, FrankerFaceZ, and 7TV emotes",
  "Have chat read aloud with everything from Chatvoice",
] as const

type BackupState = "idle" | "saving" | "saved"

export function MergeSection({ className }: { className?: string }) {
  const [hasLocalData] = React.useState(hasLocalChatvoiceData)
  const [backupState, setBackupState] = React.useState<BackupState>("idle")

  const handleDownload = async () => {
    setBackupState("saving")
    try {
      await downloadChatvoiceBackup()
      setBackupState("saved")
    } catch (error) {
      setBackupState("idle")
      toast.error(
        error instanceof Error
          ? `Backup failed: ${error.message}`
          : "Backup failed. Open Chatvoice and export it from Settings > Backup."
      )
    }
  }

  return (
    <section
      id="peepochat"
      aria-labelledby="peepochat-heading"
      className={cn(
        "flex w-full max-w-4xl scroll-mt-8 flex-col items-center",
        className
      )}
    >
      <MergedIcons className="[--merge-icon:5rem] sm:[--merge-icon:6rem]" />

      <h2
        id="peepochat-heading"
        className="mt-8 text-center font-syne text-3xl font-bold tracking-tight text-balance sm:text-4xl"
      >
        Chatvoice is merging into Peepochat
      </h2>
      <p className="mt-4 max-w-xl text-center text-base text-pretty text-white/55 sm:text-lg">
        Everything Chatvoice does now lives inside Peepochat. Chatvoice keeps
        working, but new features and fixes will only land in Peepochat.
      </p>

      <div className="mt-14 grid w-full gap-12 text-left md:grid-cols-2 md:gap-14">
        <div className="relative pt-6">
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-px bg-[#6E11B0]"
          />
          <h3 className="font-syne text-xl font-bold tracking-tight">
            Why are they merging?
          </h3>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-pretty text-white/60">
            Peepochat started as a fork of Chatvoice, so the two apps have
            always shared the same foundation. Rather than keep building two
            apps side by side, Chatvoice&apos;s text-to-speech has moved into
            Peepochat, where it sits next to a full chat client. That includes:
          </p>
          <FeatureList items={CARRIED_OVER} dot="bg-[#a35ad8]" />
        </div>

        <div className="relative pt-6">
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-px bg-[#5FBE5F]"
          />
          <h3 className="font-syne text-xl font-bold tracking-tight">
            What is Peepochat?
          </h3>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-pretty text-white/60">
            Peepochat is a Twitch chat client that runs entirely in your
            browser. You sign in with Twitch so you can chat too, and like
            Chatvoice, your settings never leave your device. With Peepochat you
            can:
          </p>
          <FeatureList items={PEEPOCHAT_FEATURES} dot="bg-[#5FBE5F]" />
        </div>
      </div>

      <div className="mt-14 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
        <a
          href={PEEPOCHAT_IMPORT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-medium text-[#061206]",
            "bg-[#5FBE5F] shadow-[0_8px_32px_-10px_#5FBE5FB3] transition-transform hover:scale-[1.02] active:scale-[0.98]",
            "focus-visible:ring-2 focus-visible:ring-[#5FBE5F]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:outline-none"
          )}
        >
          Import into Peepochat
          <ExternalLinkIcon className="size-4" aria-hidden />
        </a>
        {hasLocalData && (
          <button
            type="button"
            onClick={handleDownload}
            disabled={backupState === "saving"}
            className={cn(
              "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[0.95rem] font-medium text-white/75 transition-colors",
              "hover:bg-white/8 hover:text-white disabled:opacity-60",
              "focus-visible:ring-2 focus-visible:ring-violet-300/70 focus-visible:outline-none"
            )}
          >
            {backupState === "saving" ? (
              <LoaderCircleIcon className="size-4 animate-spin" aria-hidden />
            ) : backupState === "saved" ? (
              <CheckIcon className="size-4" aria-hidden />
            ) : (
              <CloudDownloadIcon className="size-4" aria-hidden />
            )}
            {backupState === "saved"
              ? "Backup downloaded"
              : "Download Chatvoice backup"}
          </button>
        )}
      </div>
    </section>
  )
}

function FeatureList({
  items,
  dot,
}: {
  items: readonly string[]
  dot: string
}) {
  return (
    <ul className="mt-4 space-y-2.5 text-[0.95rem] text-white/80">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            aria-hidden
            className={cn("mt-2.5 size-1.5 shrink-0 rounded-full", dot)}
          />
          {item}
        </li>
      ))}
    </ul>
  )
}
