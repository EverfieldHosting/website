import { useCallback, useEffect, useRef, useState } from 'react';
import Background from './components/Background';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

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

  return (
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
  );
}
