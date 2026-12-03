import { AnimatePresence, motion } from 'motion/react';
import { useStudioUI } from '../../context/StudioContext';

export function InteractionHint() {
  const { hintVisible } = useStudioUI();

  return (
    <AnimatePresence>
      {hintVisible && (
        <motion.p
          key="interaction-hint"
          id="interaction-hint"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: 0.35 }}
          className="pointer-events-none fixed top-[3.6rem] sm:top-[5.1rem] bottom-auto left-1/2 -translate-x-1/2 min-[900px]:translate-x-0 min-[900px]:top-auto min-[900px]:bottom-4 min-[900px]:left-[clamp(1.75rem,6vw,5rem)] z-20 max-w-[calc(100vw-1rem)] whitespace-nowrap rounded-full bg-surface border border-edge px-3 sm:px-3.5 py-1 sm:py-1.5 text-[0.7rem] sm:text-[0.8rem] font-medium text-muted shadow-soft"
        >
          ลองแตะที่ดาว ลูกบอล หรือกล่องของขวัญใต้ต้นไม้ดูสิ
        </motion.p>
      )}
    </AnimatePresence>
  );
}
