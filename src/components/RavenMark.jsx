const RAVEN_WIDTHS = [96, 256, 512, 1024];

export const RAVEN_SRC = '/images/raven-512.webp';
export const RAVEN_SRCSET = RAVEN_WIDTHS.map((width) => `/images/raven-${width}.webp ${width}w`).join(
  ', ',
);

/** Optimized responsive Everfield raven mark. */
export default function RavenMark({ className = '', sizes = '96px', alt = '', ...props }) {
  return (
    <img
      src={RAVEN_SRC}
      srcSet={RAVEN_SRCSET}
      sizes={sizes}
      alt={alt}
      draggable={false}
      decoding="async"
      className={className}
      {...props}
    />
  );
}
