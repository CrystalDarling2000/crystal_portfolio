import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';

interface NoticeToastProps {
  message: string | null;
  onClose: () => void;
}

export function NoticeToast({ message, onClose }: NoticeToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 max-w-md w-[calc(100vw-2rem)] rounded-2xl bg-surface/95 backdrop-blur-xl text-ink shadow-2xl border border-line-strong px-4 py-3 flex items-start gap-3"
        >
          <Info className="w-4 h-4 text-accent shrink-0 mt-0.5" />
          <p className="text-[12.5px] leading-relaxed text-ink-secondary flex-1">{message}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Dismiss notification"
            className="text-ink-muted hover:text-ink transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
