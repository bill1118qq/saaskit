"use client";

import { useState, useCallback } from "react";

export interface Toast {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "destructive" | "success";
}

let toastCounter = 0;

const listeners: Array<(toasts: readonly Toast[]) => void> = [];
let memoryToasts: readonly Toast[] = [];

function emitChange() {
  for (const listener of listeners) {
    listener(memoryToasts);
  }
}

export function toast(props: Omit<Toast, "id">) {
  const id = String(++toastCounter);
  const newToast = { ...props, id };
  memoryToasts = [...memoryToasts, newToast];
  emitChange();

  setTimeout(() => {
    memoryToasts = memoryToasts.filter((t) => t.id !== id);
    emitChange();
  }, 4000);
}

export function useToast() {
  const [toasts, setToasts] = useState<readonly Toast[]>(memoryToasts);

  const subscribe = useCallback(() => {
    listeners.push(setToasts);
    return () => {
      const index = listeners.indexOf(setToasts);
      if (index > -1) listeners.splice(index, 1);
    };
  }, []);

  useState(() => {
    return subscribe();
  });

  return {
    toasts,
    toast,
    dismiss: (id: string) => {
      memoryToasts = memoryToasts.filter((t) => t.id !== id);
      emitChange();
    },
  };
}
