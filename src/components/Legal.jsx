import { Link, useLocation } from 'react-router-dom';
import { LEGAL_DOCUMENTS, LEGAL_TABS } from '../content/legal';

function sectionFromPath(pathname) {
  const cleaned = pathname.replace(/\/+$/, '');
  if (cleaned.endsWith('/terms')) return 'terms';
  if (cleaned.endsWith('/privacy')) return 'privacy';
  return 'privacy';
}

export default function Legal({ section }) {
  const location = useLocation();
  const activeSection = LEGAL_DOCUMENTS[section] ? section : sectionFromPath(location.pathname);
  const doc = LEGAL_DOCUMENTS[activeSection];

  return (
    <div className="legal-page relative z-10 mx-auto w-full max-w-[860px] pb-20 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16">
      <nav aria-label="Legal sections" className="border-b border-white/10">
        <ul className="flex gap-1 overflow-x-auto overflow-y-hidden" role="tablist">
          {LEGAL_TABS.map((tab) => {
            const selected = tab.id === activeSection;
            return (
              <li key={tab.id} role="presentation">
                <Link
                  to={tab.href}
                  id={`tab-${tab.id}`}
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`panel-${tab.id}`}
                  className={`inline-flex items-center whitespace-nowrap border-b-2 px-3 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-200 sm:px-4 sm:text-sm ${
                    selected
                      ? '-mb-px border-[#9be36f] text-white'
                      : '-mb-px border-transparent text-white/50 hover:text-white/80'
                  }`}
                >
                  {tab.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <article
        id={`panel-${doc.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${doc.id}`}
        className="legal-doc mt-10 sm:mt-12"
      >
        <header className="legal-header border-b border-white/10 pb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">
            Everfield Hosting
          </p>
          <h1
            id="legal-title"
            className="mt-3 text-[clamp(2rem,6vw,3rem)] font-medium leading-[1.05] tracking-[-0.035em] text-white"
          >
            {doc.label}
          </h1>
          <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/55">
            <div className="flex flex-wrap gap-x-2">
              <dt className="text-white/40">Effective Date:</dt>
              <dd>{doc.effectiveDate}</dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="text-white/40">Last Updated:</dt>
              <dd>{doc.lastUpdated}</dd>
            </div>
          </dl>
        </header>

        <div
          className="legal-body mt-8"
          dangerouslySetInnerHTML={{ __html: doc.body }}
        />
      </article>
    </div>
  );
}
