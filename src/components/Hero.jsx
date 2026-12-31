import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { LINKS } from '../config';
import DiscordIcon from './icons/DiscordIcon';


export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="home-hero relative z-10 mx-auto w-full max-w-[1160px] text-center">
      <h1
        id="hero-title"
        className="text-[clamp(2.4rem,10.2vw,3.25rem)] font-medium leading-[0.94] tracking-[-0.045em] text-white md:text-[clamp(3.5rem,8.5vw,4.75rem)] lg:text-[clamp(3.75rem,7.2vw,8.25rem)]"
      >
        <span className="block">Get your server now.</span>
        <span className="block text-[#9be36f] drop-shadow-[0_0_36px_rgba(155,227,111,0.16)]">
          Free, forever.
        </span>
      </h1>

      <p className="mx-auto mt-6 max-w-[35rem] text-[15px] leading-[1.7] text-white/70 sm:text-base lg:mt-7 lg:text-[17px]">
        Get your game server in minutes with a clean control panel, live console and total
        control. Live your dream.
      </p>

      <div className="hero-actions mx-auto mt-7 grid w-full max-w-[22rem] grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:w-auto sm:max-w-none sm:items-center sm:justify-center sm:gap-3">
        <a
          href={LINKS.panel}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-3 text-xs font-semibold tracking-[-0.01em] text-black shadow-[0_12px_32px_-12px_rgba(255,255,255,0.45)] transition-all duration-200 hover:bg-white/90 active:scale-[0.98] sm:h-12 sm:gap-2 sm:px-5 sm:text-sm lg:h-[52px] lg:px-6 lg:text-[15px]"
        >
          Open the panel
          <ArrowRight
            aria-hidden="true"
            size={15}
            strokeWidth={2.2}
            className="transition-transform duration-200 group-hover:translate-x-0.5 sm:h-4 sm:w-4"
          />
        </a>

        <a
          href={LINKS.discord}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-white/15 bg-black/25 px-3 text-xs font-medium tracking-[-0.01em] text-white/90 backdrop-blur-md transition-all duration-200 hover:border-white/30 hover:bg-white/[0.12] active:scale-[0.98] sm:h-12 sm:gap-2 sm:px-5 sm:text-sm lg:h-[52px] lg:px-6 lg:text-[15px]"
        >
          <DiscordIcon className="h-3.5 w-3.5 shrink-0 text-white/80 sm:h-4 sm:w-4" />
          Join Discord
        </a>
      </div>

      <p className="mx-auto mt-5 max-w-[34rem] text-[11px] leading-[1.6] text-white/45 sm:text-xs">
        By continuing, you agree to Everfield&apos;s{' '}
        <Link
          to="/terms"
          className="text-white/70 underline decoration-white/25 underline-offset-2 transition-colors duration-200 hover:text-white"
        >
          Terms of Service
        </Link>{' '}
        and acknowledge our{' '}
        <Link
          to="/privacy"
          className="text-white/70 underline decoration-white/25 underline-offset-2 transition-colors duration-200 hover:text-white"
        >
          Privacy Policy
        </Link>
        .
      </p>
    </section>
  );
}
