import { Link, useLocation } from 'react-router-dom';
import RavenMark from './RavenMark';

export default function Navbar({ onOpenMenu, buttonRef }) {
  const location = useLocation();
  const onDashboard = location.pathname.startsWith('/dashboard');

  return (
    <header className="relative z-30 w-full shrink-0 bg-gradient-to-b from-black/35 to-black/5 backdrop-blur-[2px]">
      <div className="mx-auto flex h-16 w-full max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:h-[76px] lg:px-12">
        <Link
          to="/"
          aria-label="Everfield home"
          className="group flex items-center gap-2.5 rounded-sm sm:gap-3"
        >
          <RavenMark alt="" sizes="56px" className="h-6 w-auto select-none sm:h-7" />
          <span className="text-[13px] font-semibold uppercase tracking-[0.24em] text-white transition-colors duration-200 group-hover:text-white/80 sm:text-sm">
            Everfield
          </span>
        </Link>

        <div className="flex items-center gap-2.5">
          {!onDashboard && (
            <Link
              to="/dashboard"
              className="inline-flex h-10 items-center whitespace-nowrap rounded-xl border border-white/15 bg-black/25 px-3.5 text-xs font-medium text-white/90 backdrop-blur-md transition-all duration-200 hover:border-white/30 hover:bg-white/[0.12] active:scale-95 sm:h-11 sm:text-sm"
            >
              Dashboard
            </Link>
          )}

          <button
            ref={buttonRef}
            type="button"
            onClick={onOpenMenu}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-controls="site-menu"
            className="group grid h-11 w-11 place-items-center rounded-[14px] border border-white/15 bg-black/25 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] backdrop-blur-md transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08] active:scale-95 sm:h-12 sm:w-12"
          >
            <span
              aria-hidden="true"
              className="flex w-[18px] flex-col items-center gap-[4.5px] sm:w-[19px]"
            >
              <span className="h-[2px] w-full rounded-full bg-white/90" />
              <span className="h-[2px] w-full rounded-full bg-white/90" />
              <span className="h-[2px] w-full rounded-full bg-white/90" />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
