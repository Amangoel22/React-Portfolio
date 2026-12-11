import { useEffect, useRef, type ReactNode } from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";
export function Modal({
  children,
  label,
  close,
}: {
  children: ReactNode;
  label: string;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = ref.current!;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog
      data-lenis-prevent
      ref={ref}
      aria-label={label}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <motion.article
        initial={{ scale: 0.87, y: 45 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", damping: 24, stiffness: 240 }}
      >
        <button className="close" aria-label="Close" onClick={close}>
          <X />
        </button>
        {children}
      </motion.article>
    </dialog>
  );
}
