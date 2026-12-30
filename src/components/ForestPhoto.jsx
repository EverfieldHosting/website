import { useEffect, useRef, useState } from 'react';

const FOREST_WIDTHS = [960, 1280, 1672];

export const FOREST_SRC = `/images/everfield-forest-${FOREST_WIDTHS[FOREST_WIDTHS.length - 1]}.webp`;
export const FOREST_SRCSET = FOREST_WIDTHS.map(
  (width) => `/images/everfield-forest-${width}.webp ${width}w`,
).join(', ');

/**
 * Responsive hero forest photo. The image fades in over the blurred
 * `.forest-backdrop` placeholder so a slow connection never paints a
 * half-decoded background.
 */
export default function ForestPhoto({
  className = '',
  loadedOpacity = 1,
  sizes = '100vw',
  alt = '',
  ...props
}) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    // If already loaded (cached), trigger immediately
    if (img.complete && img.naturalWidth > 0) {
      setLoaded(true);
      return;
    }

    // Otherwise wait for load event
    const handleLoad = () => setLoaded(true);
    img.addEventListener('load', handleLoad, { once: true });
    return () => img.removeEventListener('load', handleLoad);
  }, []);

  // Also handle load via onLoad prop as fallback
  const handleOnLoad = () => setLoaded(true);

  return (
    <img
      ref={imgRef}
      src={FOREST_SRC}
      srcSet={FOREST_SRCSET}
      sizes={sizes}
      alt={alt}
      draggable={false}
      loading="eager"
      fetchPriority="high"
      decoding="async"
      onLoad={handleOnLoad}
      className={className}
      style={{
        opacity: loaded ? loadedOpacity : 0,
        transition: 'opacity 500ms ease',
      }}
      {...props}
    />
  );
}
