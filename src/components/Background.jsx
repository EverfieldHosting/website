import { useRef } from 'react';
import backgroundImage from '../../Assets/background.png';
import useMouseParallax from '../hooks/useMouseParallax';

export default function Background() {
  const rootRef = useRef(null);
  useMouseParallax(rootRef);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-ink"
    >
      <img
        src={backgroundImage}
        alt=""
        draggable={false}
        className="parallax-photo h-full w-full object-cover object-center brightness-[0.86] contrast-[1.02] saturate-[1.08]"
      />
      <div className="backdrop-vignette absolute inset-0" />
      <div className="backdrop-dots parallax-dots absolute inset-0 opacity-[0.16]" />
    </div>
  );
}
