"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useState
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

type ToastKind = "success" | "error" | "info";
type Toast = { id: number; kind: ToastKind; message: string };

type ToastCtx = { push: (kind: ToastKind, message: string) => void };

const Ctx = createContext<ToastCtx | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const push = useCallback((kind: ToastKind, message: string) => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, kind, message }]);
    setTimeout(() => {
      setToasts(t => t.filter(x => x.id !== id));
    }, 4000);
  }, []);

  return (
    <Ctx.Provider value={{ push }}>
      {children}
      <div
        className="fixed top-4 right-4 z-[200] space-y-2
                   w-[calc(100vw-2rem)] sm:w-96 pointer-events-none"
      >
        <AnimatePresence>
          {toasts.map(t => {
            const Icon =
              t.kind === "success"
                ? CheckCircle2
                : t.kind === "error"
                ? AlertCircle
                : Info;

            const styles = {
              success: "border-success/30 bg-success/5 text-success",
              error: "border-danger/30 bg-danger/5 text-danger",
              info: "border-primary/30 bg-primary-soft text-primary-dark"
            }[t.kind];

            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, x: 40, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 40, scale: 0.98 }}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
                className={`pointer-events-auto flex items-start gap-3 p-3.5
                            rounded-xl border bg-white shadow-lift ${styles}`}
              >
                <Icon size={18} className="mt-0.5 shrink-0" />
                <p className="text-sm text-text flex-1">{t.message}</p>
                <button
                  onClick={() =>
                    setToasts(x => x.filter(y => y.id !== t.id))
                  }
                  className="text-text-soft hover:text-text"
                  aria-label="Dismiss"
                >
                  <X size={14} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  );
}

export function useToast() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
