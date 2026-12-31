import { Link } from 'react-router-dom';
import { ArrowUpRight, LifeBuoy } from 'lucide-react';
import { LINKS } from '../config';
import DiscordIcon from './icons/DiscordIcon';
import RavenMark from './RavenMark';

const FOOTER_COLUMNS = [
  {
    heading: 'Explore',
    links: [
      { label: 'Home', href: '/', external: false },
      { label: 'Panel', href: LINKS.panel, external: true },
    ],
  },
  {
    heading: 'Community',
    links: [
      { label: 'Discord', href: LINKS.discord, external: true },
      { label: 'Support', href: LINKS.discord, external: true },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Terms of Service', href: '/terms', external: false },
      { label: 'Privacy Policy', href: '/privacy', external: false },
      { label: 'Aivink', href: LINKS.aivink, external: true },
    ],
  },
];

const SOCIAL_LINKS = [
  {
    label: 'Join our Discord',
    href: LINKS.discord,
    icon: <DiscordIcon className="h-[18px] w-[18px]" />,
  },
  {
    label: 'Get support on Discord',
    href: LINKS.discord,
    icon: <LifeBuoy aria-hidden="true" size={18} strokeWidth={1.8} />,
  },
  {
    label: 'Open the panel',
    href: LINKS.panel,
    icon: <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.8} />,
  },
];

function FooterLink({ link }) {
  const className =
    'group inline-flex items-center gap-1 text-sm text-white/60 transition-colors duration-200 hover:text-white';

  const content = (
    <>
      {link.label}
      {link.external && (
        <ArrowUpRight
          aria-hidden="true"
          size={13}
          strokeWidth={1.8}
          className="text-white/35 transition-colors duration-200 group-hover:text-white/80"
        />
      )}
    </>
  );

  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <Link to={link.href} className={className}>
      {content}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="relative z-10 w-full border-t border-white/[0.06] bg-[#070907]">
      <div className="mx-auto w-full max-w-[1180px] px-5 pb-8 pt-14 sm:px-8 lg:px-0">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 sm:gap-x-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.75fr)_minmax(0,0.75fr)_minmax(0,0.85fr)_minmax(0,0.8fr)]">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link
              to="/"
              aria-label="Everfield home"
              className="inline-flex items-center gap-3 rounded-sm"
            >
              <RavenMark alt="" sizes="56px" className="h-7 w-auto select-none" />
              <span className="text-[15px] font-semibold uppercase tracking-[0.24em] text-white">
                Everfield
              </span>
            </Link>

            <p className="mt-5 max-w-[21rem] text-sm leading-[1.65] text-white/60">
              Game server hosting built for you and your friends. A clean control panel, live
              console and full control over your server.
            </p>

            <ul className="mt-6 flex items-center gap-2.5" aria-label="Quick links">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="grid h-10 w-10 place-items-center rounded-[10px] border border-white/10 bg-white/[0.03] text-white/70 transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                  >
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.heading} aria-label={`${column.heading} links`}>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                {column.heading}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="hidden items-center justify-center lg:flex" aria-hidden="true">
            <RavenMark
              alt=""
              sizes="176px"
              className="w-44 -scale-x-100 select-none opacity-90 drop-shadow-[0_0_38px_rgba(255,255,255,0.08)]"
            />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Everfield. All rights reserved.</p>
          <p>Everfield is not affiliated with Mojang or Microsoft.</p>
        </div>
      </div>
    </footer>
  );
}
