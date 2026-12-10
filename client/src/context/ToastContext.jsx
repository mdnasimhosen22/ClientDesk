import { AlertCircle, CheckCircle2, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

const ToastContext = createContext(null);
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const remove = useCallback(
    (id) => setToasts((t) => t.filter((x) => x.id !== id)),
    [],
  );

  // const push = useCallback(
  //   (type, message) => {
  //     const id = Math.random().toString(36).slice(2);
  //     setToasts((t) => [...t, { id, type, message }]);
  //     setTimeout(() => remove(id), 4200);
  //   },
  //   [remove]
  // );
  const push = useCallback(
    (type, message, opts = {}) => {
      const id = Math.random().toString(36).slice(2);
      setToasts((t) => [
        ...t,
        {
          id,
          type,
          message,
          actionLabel: opts.actionLabel,
          onAction: opts.onAction,
        },
      ]);
      setTimeout(() => remove(id), opts.duration || 4200);
    },
    [remove],
  );

  // const api = useMemo(
  //   () => ({
  //     success: (m) => push("success", m),
  //     error: (m) => push("error", m),
  //   }),
  //   [push],
  // );
  const api = useMemo(
    () => ({
      success: (m, opts) => push("success", m, opts),
      error: (m, opts) => push("error", m, opts),
    }),
    [push],
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="toast-stack" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.type}`}>
            {t.type === "success" ? (
              <CheckCircle2 size={18} />
            ) : (
              <AlertCircle size={18} />
            )}
            <span>{t.message}</span>
            {t.actionLabel && (
              <button
                className="toast-action"
                onClick={() => {
                  remove(t.id);
                  t.onAction?.();
                }}
              >
                {t.actionLabel}
              </button>
            )}
            <button
              className="toast-close"
              onClick={() => remove(t.id)}
              aria-label="Dismiss"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
