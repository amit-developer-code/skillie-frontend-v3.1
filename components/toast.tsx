"use client"

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"

type Toast = { id: number; message: string; undo?: () => void }

const ToastContext = createContext<((message: string, undo?: () => void) => void) | null>(null)

/** `toast(message, undo?)`: a short message at the bottom of the screen, with an optional Undo. */
export function useToast() {
  const show = useContext(ToastContext)
  if (!show) throw new Error("useToast must be used inside <ToastProvider>")
  return show
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null)
  const show = useCallback((message: string, undo?: () => void) => {
    setToast({ id: Date.now(), message, undo })
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 8000)
    return () => clearTimeout(timer)
  }, [toast])

  return (
    <ToastContext value={show}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex justify-center">
        {toast && (
          <div
            key={toast.id}
            className="pointer-events-auto flex max-w-md items-center gap-2 rounded-full bg-ink py-1.5 pr-1.5 pl-5 text-sm text-white shadow-elevation-2"
          >
            <span className="min-w-0 truncate">{toast.message}</span>
            {toast.undo && (
              <Button
                size="sm"
                variant="soft"
                onClick={() => {
                  toast.undo?.()
                  setToast(null)
                }}
              >
                Undo
              </Button>
            )}
            <Button
              size="icon-sm"
              variant="ghost"
              aria-label="Dismiss"
              className="text-white hover:bg-white/10"
              onClick={() => setToast(null)}
            >
              <HugeiconsIcon icon={Cancel01Icon} strokeWidth={1.5} />
            </Button>
          </div>
        )}
      </div>
    </ToastContext>
  )
}
