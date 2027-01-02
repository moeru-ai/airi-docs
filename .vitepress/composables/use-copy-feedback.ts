import { useClipboard } from '@vueuse/core'

/**
 * Copies text to the clipboard with legacy fallback and tracks which value was copied
 * for `duration` milliseconds so multiple copy buttons can share one instance.
 */
export function useCopyFeedback(duration = 1600) {
  const { copy, copied, text } = useClipboard({ copiedDuring: duration, legacy: true })

  return {
    copy,
    isCopied: (value: string) => copied.value && text.value === value,
  }
}
