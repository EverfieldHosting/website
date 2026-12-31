import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { MENU_ITEMS } from '../config';
import useMouseParallax from '../hooks/useMouseParallax';
import DiscordIcon from './icons/DiscordIcon';
import ForestPhoto from './ForestPhoto';
import RavenMark from './RavenMark';

export default function Sidebar({ open, onClose, returnFocusRef }) {
  const panelRef = useRef(null);
  const closeButtonRef = useRef(null);

  useMouseParallax(panelRef, { enabled: open });

  useEffect(() => {
    if (!open) return undefined;

    const panel = panelRef.current;
    closeButtonRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !panel) return;

      const focusable = panel.querySelectorAll('a[href], button:not([disabled])');
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      returnFocusRef?.current?.focus({ preventScroll: true });
    };
  }, [open, onClose, returnFocusRef]);

  const handleNavClick = (event, item) => {
    if (!item.external && item.href.startsWith('#')) {
      event.preventDefault();
      requestAnimationFrame(() => {
        document.getElementById('home')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    onClose();
  };

  return (
    <aside
      ref={panelRef}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={!open ? true : undefined}
      data-open={open}
      className="site-menu fixed inset-0 z-50 overflow-hidden bg-ink text-white"
    >
      <div
        aria-hidden="true"
        className="forest-backdrop pointer-events-none absolute inset-0 overflow-hidden"
      >
        <ForestPhoto
          loadedOpacity={0.9}
          className="parallax-photo h-full w-full select-none object-cover object-center brightness-[0.62] contrast-[1.02] saturate-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/55" />
        <div className="sidebar-glow absolute inset-0" />
        <div className="backdrop-dots parallax-dots absolute inset-0 opacity-25" />
        <div className="absolute left-6 top-0 h-full w-px bg-white/10 sm:left-10 lg:left-12" />
      </div>

      <RavenMark
        alt=""
        aria-hidden="true"
        sizes="(min-width: 1024px) 46vw, (min-width: 640px) 58vw, 74vw"
        className="sidebar-raven pointer-events-none absolute -bottom-8 -right-8 w-[74vw] max-w-[660px] select-none opacity-95 drop-shadow-[0_0_70px_rgba(0,0,0,0.45)] sm:-bottom-14 sm:-right-12 sm:w-[58vw] lg:-bottom-24 lg:-right-8 lg:w-[46vw] lg:max-w-[700px]"
      />

      <div className="sidebar-shell relative z-10 flex h-full flex-col px-7 pb-7 pt-7 sm:px-12 sm:pb-10 sm:pt-9 lg:px-16 lg:pb-10 lg:pt-10">
        <Link
          to="/"
          onClick={onClose}
          aria-label="Everfield home"
          className="sidebar-logo inline-flex w-fit items-center gap-3 sm:gap-4"
        >
          <RavenMark
            alt=""
            sizes="112px"
            className="sidebar-logo-icon h-10 w-auto select-none sm:h-12 lg:h-14"
          />
          <span className="sidebar-logo-text text-[19px] font-semibold uppercase tracking-[0.22em] text-white sm:text-[22px] lg:text-[26px]">
            Everfield
          </span>
        </Link>

        <nav aria-label="Main navigation" className="sidebar-nav relative z-10 mt-10 sm:mt-12 lg:mt-14">
          <ul className="flex flex-col items-start gap-1.5 sm:gap-2.5 lg:gap-3">
            {MENU_ITEMS.map((item, index) => {
              const linkClassName =
                'sidebar-link group inline-flex items-center gap-[0.16em] py-0.5 font-medium uppercase leading-[0.94] tracking-[-0.04em] text-[#aab5c3] drop-shadow-[0_2px_18px_rgba(0,0,0,0.4)] transition-[color,transform] duration-300 hover:translate-x-2 hover:text-white';
              const content = (
                <>
                  {item.icon === 'discord' && (
                    <DiscordIcon className="mr-[0.04em] h-[0.76em] w-[0.76em] shrink-0" />
                  )}
                  <span>{item.label}</span>
                  {item.external && (
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.7}
                      className="ml-[0.06em] mt-[0.1em] h-[0.42em] w-[0.42em] shrink-0 self-start opacity-60 transition-all duration-300 group-hover:-translate-y-[0.04em] group-hover:translate-x-[0.04em] group-hover:opacity-100"
                    />
                  )}
                </>
              );

              return (
                <li
                  key={item.label}
                  className={`transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
                    open ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
                  }`}
                  style={{ transitionDelay: open ? `${160 + index * 70}ms` : '0ms' }}
                >
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClose}
                      className={linkClassName}
                    >
                      {content}
                    </a>
                  ) : item.href.startsWith('#') ? (
                    <a
                      href={item.href}
                      onClick={(event) => handleNavClick(event, item)}
                      className={linkClassName}
                    >
                      {content}
                    </a>
                  ) : (
                    <Link to={item.href} onClick={onClose} className={linkClassName}>
                      {content}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="sidebar-close sidebar-link group mt-1.5 inline-flex w-fit items-center gap-[0.16em] bg-transparent py-0.5 font-medium uppercase leading-[0.94] tracking-[-0.04em] text-[#aab5c3] drop-shadow-[0_2px_18px_rgba(0,0,0,0.4)] transition-[color,transform] duration-300 hover:translate-x-2 hover:text-white sm:mt-2.5 lg:mt-3"
        >
          Close
        </button>
      </div>
    </aside>
  );
}
