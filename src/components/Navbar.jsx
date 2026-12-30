import icon from '../../Assets/icon.png';

export default function Navbar({ onOpenMenu, buttonRef }) {
  return (
    <header className="relative z-30 w-full shrink-0 bg-gradient-to-b from-black/35 to-black/5 backdrop-blur-[2px]">
      <div className="mx-auto flex h-16 w-full max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:h-[76px] lg:px-12">
        <a
          href="#home"
          aria-label="Everfield home"
          className="group flex items-center gap-2.5 rounded-sm sm:gap-3"
        >
          <img
            src={icon}
            alt=""
            draggable={false}
            className="h-6 w-auto select-none sm:h-7"
          />
          <span className="text-[13px] font-semibold uppercase tracking-[0.24em] text-white transition-colors duration-200 group-hover:text-white/80 sm:text-sm">
            Everfield
          </span>
        </a>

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
    </header>
  );
}
