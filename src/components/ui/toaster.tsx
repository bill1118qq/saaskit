"use client";

import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export function Toaster() {
  const { toasts, dismiss } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "flex items-start gap-3 rounded-lg border bg-background p-4 shadow-lg animate-in fade-in slide-in-from-bottom-5 duration-300 min-w-[300px] max-w-[420px]",
            toast.variant === "destructive" && "border-destructive text-destructive"
          )}
        >
          <div className="flex-1">
            <p className="text-sm font-semibold">{toast.title}</p>
            {toast.description && (
              <p className="mt-1 text-xs opacity-80">{toast.description}</p>
            )}
          </div>
          <button
            onClick={() => dismiss(toast.id)}
            className="text-xs opacity-50 hover:opacity-100"
          >
            Dismiss
          </button>
        </div>
      ))}
    </div>
  );
}
