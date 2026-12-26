import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorGlow() {
  const [visible, setVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  // Silky-smooth spring physics for diffused ambient light
  const glowX = useSpring(mouseX, { stiffness: 110, damping: 24, mass: 0.6 });
  const glowY = useSpring(mouseY, { stiffness: 110, damping: 24, mass: 0.6 });

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    setIsFinePointer(media.matches);
    const onMediaChange = (e: MediaQueryListEvent) => setIsFinePointer(e.matches);
    media.addEventListener('change', onMediaChange);

    if (!media.matches) {
      return () => media.removeEventListener('change', onMediaChange);
    }

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, select, [role="button"]')
      );
      setIsPointer(interactive);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      media.removeEventListener('change', onMediaChange);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [mouseX, mouseY, visible]);

  if (!isFinePointer) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      {/* Pure, diffused bluish ambient light (no circle border or dot) */}
      <motion.div
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
          background:
            'radial-gradient(circle, rgba(37, 99, 235, 0.22) 0%, rgba(56, 189, 248, 0.12) 35%, rgba(99, 102, 241, 0.04) 58%, transparent 74%)',
          filter: 'blur(36px)',
        }}
        animate={{
          scale: isPointer ? 1.18 : 1,
          opacity: isPointer ? 1 : 0.85,
        }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="w-[440px] h-[440px] rounded-full"
      />
    </div>
  );
}
