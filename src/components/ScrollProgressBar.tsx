import { memo, useEffect, useRef } from 'react';

export const ScrollProgressBar = memo(function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const node = barRef.current;
      if (!node) return;

      const docEl = document.documentElement;
      const maxScroll = docEl.scrollHeight - window.innerHeight;
      const raw = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      const clamped = Math.min(1, Math.max(0, raw));

      node.style.transform = `scale3d(${clamped}, 1, 1)`;
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && document.body) {
      resizeObserver = new ResizeObserver(scheduleUpdate);
      resizeObserver.observe(document.body);
    }

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-50 h-[2.5px] sm:h-[3px] pointer-events-none select-none overflow-hidden bg-transparent"
    >
      <div
        ref={barRef}
        className="w-full h-full origin-left scale-x-0 bg-gradient-to-r from-[#6B5744] via-[#A6834D] to-[#E8DFD1] will-change-transform transition-transform duration-100 ease-out motion-reduce:transition-none shadow-[0_0_8px_rgba(198,164,110,0.45)]"
      />
    </div>
  );
});
