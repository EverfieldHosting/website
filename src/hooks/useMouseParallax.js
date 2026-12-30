import { useEffect } from 'react';

export default function useMouseParallax(rootRef, { enabled = true, ease = 0.075 } = {}) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !enabled) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frameId = 0;

    const write = () => {
      root.style.setProperty('--px', currentX.toFixed(4));
      root.style.setProperty('--py', currentY.toFixed(4));
    };

    const step = () => {
      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;

      const settled =
        Math.abs(targetX - currentX) < 0.0005 && Math.abs(targetY - currentY) < 0.0005;

      if (settled) {
        currentX = targetX;
        currentY = targetY;
        write();
        frameId = 0;
        return;
      }

      write();
      frameId = requestAnimationFrame(step);
    };

    const schedule = () => {
      if (!frameId) frameId = requestAnimationFrame(step);
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      const { clientWidth, clientHeight } = document.documentElement;
      targetX = event.clientX / clientWidth - 0.5;
      targetY = event.clientY / clientHeight - 0.5;
      schedule();
    };

    const reset = () => {
      targetX = 0;
      targetY = 0;
      schedule();
    };

    const handleMouseOut = (event) => {
      if (!event.relatedTarget) reset();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('mouseout', handleMouseOut);
    window.addEventListener('blur', reset);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('blur', reset);
      if (frameId) cancelAnimationFrame(frameId);
      root.style.removeProperty('--px');
      root.style.removeProperty('--py');
    };
  }, [rootRef, enabled, ease]);
}
