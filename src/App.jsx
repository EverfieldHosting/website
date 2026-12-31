import { useCallback, useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Background from './components/Background';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Legal from './components/Legal';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import usePageMeta from './hooks/usePageMeta';

function metaSectionForPath(pathname) {
  const cleaned = pathname.replace(/\/+$/, '') || '/';

  if (cleaned === '/terms' || cleaned === '/legal/terms') return 'terms';
  if (cleaned === '/privacy' || cleaned === '/legal' || cleaned.startsWith('/legal/')) {
    return 'privacy';
  }

  return null;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const location = useLocation();
  const activeMetaSection = metaSectionForPath(location.pathname);

  usePageMeta(activeMetaSection);

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const renderLegal = (section) => (
    <>
      <div
        id="legal"
        inert={menuOpen ? true : undefined}
        aria-hidden={menuOpen ? 'true' : undefined}
        className="relative flex min-h-dvh w-full flex-col bg-ink font-sans text-white"
      >
        <Navbar onOpenMenu={openMenu} buttonRef={menuButtonRef} />
        <main className="relative z-10 mx-auto w-full max-w-[1360px] flex-1 px-5 sm:px-8 lg:px-12">
          <Legal section={section} />
        </main>
        <Footer />
      </div>

      <Sidebar open={menuOpen} onClose={closeMenu} returnFocusRef={menuButtonRef} />
    </>
  );

  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <div
              id="home"
              inert={menuOpen ? true : undefined}
              aria-hidden={menuOpen ? 'true' : undefined}
              className="relative min-h-dvh w-full bg-ink font-sans text-white"
            >
              <section className="relative flex h-dvh w-full flex-col overflow-hidden">
                <Background />
                <Navbar onOpenMenu={openMenu} buttonRef={menuButtonRef} />
                <main className="relative z-10 mx-auto flex min-h-0 w-full max-w-[1360px] flex-1 items-center justify-center overflow-hidden px-5 sm:px-8 lg:px-12">
                  <Hero />
                </main>
              </section>

              <Footer />
            </div>

            <Sidebar open={menuOpen} onClose={closeMenu} returnFocusRef={menuButtonRef} />
          </>
        }
      />
      <Route path="/terms" element={renderLegal('terms')} />
      <Route path="/privacy" element={renderLegal('privacy')} />
      <Route path="/legal/*" element={renderLegal()} />
      <Route
        path="/dashboard"
        element={
          <>
            <div
              id="dashboard"
              inert={menuOpen ? true : undefined}
              aria-hidden={menuOpen ? 'true' : undefined}
              className="relative flex min-h-dvh w-full flex-col bg-ink font-sans text-white"
            >
              <Navbar onOpenMenu={openMenu} buttonRef={menuButtonRef} />
              <main className="relative z-10 mx-auto w-full max-w-[1360px] flex-1 px-5 pt-10 sm:px-8 lg:px-12">
                <h1 className="mb-6 text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
                  Dashboard
                </h1>
                <Dashboard />
              </main>
              <Footer />
            </div>

            <Sidebar open={menuOpen} onClose={closeMenu} returnFocusRef={menuButtonRef} />
          </>
        }
      />
    </Routes>
  );
}
