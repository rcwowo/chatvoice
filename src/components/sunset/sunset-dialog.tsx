import * as React from "react"
import {
  CheckIcon,
  CloudDownloadIcon,
  ExternalLinkIcon,
  LoaderCircleIcon,
} from "lucide-react"
import { toast } from "sonner"

import peepochatIconSrc from "/branding/peepochat-appicon.png"
import { useChatvoiceSettings } from "@/lib/chatvoice-context"
import {
  BACKUP_CONTENTS,
  downloadChatvoiceBackup,
  PEEPOCHAT_IMPORT_URL,
} from "@/lib/sunset"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

type BackupState = "idle" | "saving" | "saved"

export function SunsetDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { config } = useChatvoiceSettings()
  const [backupState, setBackupState] = React.useState<BackupState>("idle")
  const [opened, setOpened] = React.useState(false)

  const handleDownload = async () => {
    setBackupState("saving")
    try {
      await downloadChatvoiceBackup(config)
      setBackupState("saved")
    } catch (error) {
      setBackupState("idle")
      toast.error(
        error instanceof Error
          ? `Backup failed: ${error.message}`
          : "Backup failed. Try again from Settings > Backup."
      )
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <img src={peepochatIconSrc} alt="" className="size-11 shrink-0" />
          <DialogTitle className="font-syne text-lg tracking-tight">
            Chatvoice is merging into Peepochat
          </DialogTitle>
          <DialogDescription className="text-pretty">
            Everything Chatvoice does is now built into Peepochat, a full Twitch
            chat client that also runs in your browser. Chatvoice still works,
            but it won't get any more updates.
          </DialogDescription>
        </DialogHeader>

        <ol className="relative space-y-5 py-1">
          <span
            aria-hidden
            className="absolute top-3 bottom-3 left-3 w-px bg-border"
          />

          <MigrationStep number={1} done={backupState === "saved"}>
            <p className="font-medium text-foreground">Download your backup</p>
            <p className="mt-0.5 text-muted-foreground">
              One file with everything you've set up:
            </p>
            <ul className="mt-1.5 space-y-0.5 text-muted-foreground">
              {BACKUP_CONTENTS.map((item) => (
                <li key={item} className="flex gap-2">
                  <span
                    aria-hidden
                    className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/60"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <Button
              className="mt-3"
              variant={backupState === "saved" ? "outline" : "default"}
              onClick={handleDownload}
              disabled={backupState === "saving"}
            >
              {backupState === "saving" ? (
                <LoaderCircleIcon className="animate-spin" />
              ) : backupState === "saved" ? (
                <CheckIcon />
              ) : (
                <CloudDownloadIcon />
              )}
              {backupState === "saved" ? "Download again" : "Download backup"}
            </Button>
          </MigrationStep>

          <MigrationStep number={2} done={opened}>
            <p className="font-medium text-foreground">
              Import it into Peepochat
            </p>
            <p className="mt-0.5 text-muted-foreground">
              Peepochat walks you through signing in with Twitch and choosing
              your backup file.
            </p>
            <Button
              asChild
              variant={
                backupState === "saved" && !opened ? "default" : "outline"
              }
              className="mt-3"
            >
              <a
                href={PEEPOCHAT_IMPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpened(true)}
              >
                Import into Peepochat
                <ExternalLinkIcon />
              </a>
            </Button>
          </MigrationStep>
        </ol>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function MigrationStep({
  number,
  done = false,
  children,
}: {
  number: number
  done?: boolean
  children: React.ReactNode
}) {
  return (
    <li className="relative flex gap-3.5">
      <span
        className={cn(
          "relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums ring-4 ring-popover transition-colors",
          done
            ? "bg-primary text-primary-foreground"
            : "bg-muted text-muted-foreground"
        )}
      >
        {done ? <CheckIcon className="size-3.5" aria-hidden /> : number}
        {done && <span className="sr-only">Step {number}, done</span>}
      </span>
      <div className="min-w-0 flex-1 pt-0.5">{children}</div>
    </li>
  )
}
