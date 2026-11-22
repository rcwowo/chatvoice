import { getAllAssignments } from "@/lib/assignments-db"
import {
  exportConfigBackup,
  hasStoredConfig,
  loadConfig,
  type AppConfig,
} from "@/lib/chatvoice-config"
import { getAllSoundEffectAudioBackup } from "@/lib/sound-effects-db"

export const PEEPOCHAT_URL = "https://chat.rcw.lol"

export const PEEPOCHAT_IMPORT_URL = `${PEEPOCHAT_URL}/chatvoice`

export const BACKUP_CONTENTS = [
  "Voice profiles and who they're assigned to",
  "Sound effects, including the audio files",
  "Chat command settings and whitelist",
  "Filters, blocklists, and word replacements",
  "Saved channels and general settings",
] as const

const SUNSET_NOTICE_KEY = "chatvoice::sunset-notice-seen"

export function hasSeenSunsetNotice(): boolean {
  try {
    return localStorage.getItem(SUNSET_NOTICE_KEY) !== null
  } catch {
    return true
  }
}

export function markSunsetNoticeSeen(): void {
  try {
    localStorage.setItem(SUNSET_NOTICE_KEY, new Date().toISOString())
  } catch {
    return
  }
}

export function hasLocalChatvoiceData(): boolean {
  try {
    return hasStoredConfig()
  } catch {
    return false
  }
}

export async function downloadChatvoiceBackup(
  config: AppConfig = loadConfig()
): Promise<void> {
  const [assignments, soundEffectAudio] = await Promise.all([
    getAllAssignments(),
    getAllSoundEffectAudioBackup(),
  ])
  const backup = exportConfigBackup(config, assignments, soundEffectAudio)
  const blob = new Blob([backup], { type: "application/json" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = `chatvoice-backup-${new Date().toISOString().slice(0, 10)}.json`
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
