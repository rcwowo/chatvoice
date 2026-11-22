import * as React from "react"
import {
  CloudDownloadIcon,
  CloudUploadIcon,
  ExternalLinkIcon,
} from "lucide-react"
import { toast } from "sonner"

import { useChatvoiceSettings } from "@/lib/chatvoice-context"
import { clearAssignments } from "@/lib/assignments-db"
import { clearSoundEffectAudio } from "@/lib/sound-effects-db"
import { downloadChatvoiceBackup, PEEPOCHAT_IMPORT_URL } from "@/lib/sunset"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SectionHeading } from "@/components/settings/settings-primitives"
import peepochatIconSrc from "/branding/peepochat-appicon.png"

export function BackupTab() {
  const { config, restoreBackup } = useChatvoiceSettings()
  const fileInputRef = React.useRef<HTMLInputElement | null>(null)

  const downloadBackup = async () => {
    try {
      await downloadChatvoiceBackup(config)
    } catch (error) {
      toast.error(
        error instanceof Error
          ? `Backup failed: ${error.message}`
          : "Backup failed. Try again."
      )
    }
  }

  const handleRestoreBackup = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0]
    if (!file) return

    try {
      const payload = await file.text()
      await restoreBackup(payload)
      toast.success("Backup restored successfully.")
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Backup restore failed"
      )
    } finally {
      event.target.value = ""
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-3.5 rounded-xl border border-primary/25 bg-primary/8 p-4 text-sm">
        <img src={peepochatIconSrc} alt="" className="size-10 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="font-medium">Switching to Peepochat?</p>
          <p className="mt-1 leading-relaxed text-pretty text-muted-foreground">
            Export a backup below, then import it into Peepochat. Peepochat
            walks you through the rest.
          </p>
          <Button asChild size="sm" variant="outline" className="mt-3">
            <a
              href={PEEPOCHAT_IMPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Import into Peepochat
              <ExternalLinkIcon />
            </a>
          </Button>
        </div>
      </div>

      <SectionHeading
        title="Backups"
        description="Export a human-readable local backup, or restore a previous one."
      />

      <div className="rounded-xl border border-border bg-muted/30 p-4 text-sm text-muted-foreground">
        <div className="font-medium text-foreground">What gets saved</div>
        <ul className="mt-2 space-y-1">
          <li>· Twitch channel settings</li>
          <li>· Voice profile library</li>
          <li>· Randomized user assignments</li>
          <li>· Filters, limits, blocklists, and word replacements</li>
          <li>· Chat command settings and whitelist</li>
          <li>· Sound effect settings and audio files</li>
          <li>· Schema version metadata for migrations</li>
        </ul>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Button onClick={downloadBackup}>
          <CloudDownloadIcon className="size-4" />
          Export backup
        </Button>
        <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
          <CloudUploadIcon className="size-4" />
          Restore backup
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={handleRestoreBackup}
        />
      </div>

      <Separator />

      <SectionHeading title="Danger zone" />
      <Button
        variant="destructive"
        onClick={async () => {
          if (
            window.confirm(
              "This will reset ALL settings to defaults. This cannot be undone. Continue?"
            )
          ) {
            await clearAssignments()
            await clearSoundEffectAudio()
            localStorage.clear()
            window.location.reload()
          }
        }}
      >
        Delete all settings
      </Button>
    </div>
  )
}
