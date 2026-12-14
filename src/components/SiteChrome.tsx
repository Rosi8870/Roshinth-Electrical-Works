'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import QuickBookingModal from '@/components/QuickBookingModal';

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isQuotation = pathname === '/quotation';

  const [isLight, setIsLight] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<'hero' | 'about' | 'services' | 'gallery' | 'contact'>('hero');
  const ignoreScrollUntil = useRef<number>(0);

  const handleNavSectionClick = (section: 'hero' | 'about' | 'services' | 'gallery' | 'contact') => {
    ignoreScrollUntil.current = Date.now() + 900;
    setActiveSection(section);
    closeMenu();
  };

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light') {
      document.body.classList.add('light-mode');
      document.body.classList.remove('dark-mode');
      setIsLight(true);
    } else {
      document.body.classList.add('dark-mode');
      document.body.classList.remove('light-mode');
      setIsLight(false);
    }
  }, []);

  const toggleTheme = () => {
    const nextLight = !isLight;
    setIsLight(nextLight);
    if (nextLight) {
      document.body.classList.add('light-mode');
      document.body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    } else {
      document.body.classList.add('dark-mode');
      document.body.classList.remove('light-mode');
      localStorage.setItem('theme', 'dark');
    }
  };

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    document.body.classList.remove('menu-open');
  }, []);

  const toggleMenu = () => {
    setMenuOpen((prev) => {
      const next = !prev;
      if (next) {
        document.body.classList.add('menu-open');
      } else {
        document.body.classList.remove('menu-open');
      }
      return next;
    });
  };

  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768) closeMenu();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };
    window.addEventListener('resize', onResize);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', onResize);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [closeMenu]);

  useEffect(() => {
    const sectionIds: Array<{ id: string; nav: 'hero' | 'about' | 'services' | 'gallery' | 'contact' }> = [
      { id: 'hero', nav: 'hero' },
      { id: 'about', nav: 'about' },
      { id: 'why-choose-us', nav: 'about' },
      { id: 'services', nav: 'services' },
      { id: 'process', nav: 'services' },
      { id: 'gallery', nav: 'gallery' },
      { id: 'testimonials', nav: 'gallery' },
      { id: 'google-reviews', nav: 'gallery' },
      { id: 'service-areas', nav: 'gallery' },
      { id: 'faq', nav: 'gallery' },
      { id: 'contact', nav: 'contact' },
    ];

    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      if (pathname === '/' && Date.now() >= ignoreScrollUntil.current) {
        const scrollPos = window.scrollY + 180;
        let current: 'hero' | 'about' | 'services' | 'gallery' | 'contact' = 'hero';
        for (const item of sectionIds) {
          const el = document.getElementById(item.id);
          if (el && el.offsetTop <= scrollPos) {
            current = item.nav;
          }
        }
        // If near bottom of page, highlight Contact
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
          current = 'contact';
        }
        setActiveSection(current);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const revealElements = document.querySelectorAll(
      '.reveal-up, .reveal-scale, .reveal-left, .reveal-right'
    );
    const checkReveal = () => {
      const triggerBottom = window.innerHeight * 0.9;
      revealElements.forEach((el) => {
        const elTop = el.getBoundingClientRect().top;
        if (elTop < triggerBottom) {
          el.classList.add('active');
        }
      });
    };
    window.addEventListener('scroll', checkReveal, { passive: true });
    checkReveal();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scroll', checkReveal);
    };
  }, [pathname]);

  useEffect(() => {
    const cursor = document.querySelector('.cursor-glow') as HTMLElement | null;
    if (!cursor || !window.matchMedia('(pointer: fine)').matches) return;

    cursor.style.display = 'block';
    const onMouseMove = (e: MouseEvent) => {
      window.requestAnimationFrame(() => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      });
    };

    document.addEventListener('mousemove', onMouseMove);
    return () => {
      document.removeEventListener('mousemove', onMouseMove);
    };
  }, [pathname]);

  const currentYear = new Date().getFullYear();

  return (
    <>
      <div className="cursor-glow" />

      {!isQuotation && (
        <>
          <header className={`glass-header${scrolled ? ' scrolled' : ''}`}>
            <div className="container header-inner">
              <Link href="/" className="brand-lockup">
                <img
                  src="/roshinth-electrical-works-logo-nagercoil.webp"
                  alt="Roshinth Electrical Works Logo"
                  width={34}
                  height={34}
                  className="brand-logo-img"
                />
                <span className="logo">
                  REW
                  <span className="logo-sub">Electrical &amp; Automation</span>
                </span>
              </Link>

              <nav id="main-nav" className={menuOpen ? 'show' : ''}>
                <ul className="nav-links-flat">
                  <li>
                    <Link
                      href={pathname === '/' ? '#hero' : '/'}
                      onClick={() => handleNavSectionClick('hero')}
                      className={pathname === '/' && activeSection === 'hero' ? 'active' : ''}
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#about"
                      onClick={() => handleNavSectionClick('about')}
                      className={pathname === '/' && activeSection === 'about' ? 'active' : ''}
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#services"
                      onClick={() => handleNavSectionClick('services')}
                      className={
                        (pathname === '/' && activeSection === 'services') ||
                        pathname.startsWith('/services')
                          ? 'active'
                          : ''
                      }
                    >
                      Services
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/gallery"
                      onClick={closeMenu}
                      className={
                        pathname === '/gallery' ||
                        (pathname === '/' && activeSection === 'gallery')
                          ? 'active'
                          : ''
                      }
                    >
                      Projects
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/estimator"
                      onClick={closeMenu}
                      className={pathname === '/estimator' ? 'active' : ''}
                    >
                      Estimator
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#contact"
                      onClick={() => handleNavSectionClick('contact')}
                      className={pathname === '/' && activeSection === 'contact' ? 'active' : ''}
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
                <a href="tel:8220296610" className="header-cta mobile-only-cta" onClick={closeMenu}>
                  <i className="fas fa-phone" /> Call +91 8220296610
                </a>
              </nav>

              <div className="header-actions">
                <a href="tel:8220296610" className="header-cta desktop-only-cta">
                  <i className="fas fa-phone" /> +91 8220296610
                </a>
                <button
                  id="theme-toggle"
                  aria-label="Toggle Theme"
                  onClick={toggleTheme}
                >
                  <i className={isLight ? 'fas fa-moon' : 'fas fa-sun'} />
                </button>
                <button
                  id="menu-toggle"
                  aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={menuOpen}
                  onClick={toggleMenu}
                >
                  <i className={menuOpen ? 'fas fa-times' : 'fas fa-bars'} />
                </button>
              </div>
            </div>
          </header>

          <button
            className={`nav-backdrop${menuOpen ? ' show' : ''}`}
            aria-label="Close menu"
            onClick={closeMenu}
          />
        </>
      )}

      {children}

      {!isQuotation && (
        <>
          <footer>
            <div className="container footer-content">
              <div className="footer-block brand-block">
                <Link href="/" className="brand-lockup">
                  <img
                    src="/roshinth-electrical-works-logo-nagercoil.webp"
                    alt="Roshinth Electrical Works Logo"
                    width={40}
                    height={40}
                    className="brand-logo-img"
                  />
                  <span className="logo">
                    REW
                    <span className="logo-sub">Roshinth Electrical Works</span>
                  </span>
                </Link>
                <p>
                  Combining 30 years of global electrical excellence across India and Arab
                  countries with uncompromising quality and safety.
                </p>
              </div>
              <div className="footer-block links-block">
                <h4>Explore</h4>
                <ul>
                  <li>
                    <Link href={pathname === '/' ? '#hero' : '/'}>Home</Link>
                  </li>
                  <li>
                    <Link href="/#about">About</Link>
                  </li>
                  <li>
                    <Link href="/#services">Services</Link>
                  </li>
                  <li>
                    <Link href="/gallery">Projects Gallery</Link>
                  </li>
                  <li>
                    <Link href="/#contact">Contact</Link>
                  </li>
                </ul>
              </div>
              <div className="footer-block copy-block">
                <p>
                  <a
                    href="https://g.page/r/Cee1YrWdJH3REBM/review"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Leave a Google Review
                  </a>
                </p>
                <p>
                  &copy; <span className="current-year">{currentYear}</span> Roshinth Electrical
                  Works. All Rights Reserved.
                </p>
                <p style={{ marginTop: 10, fontSize: '0.85rem' }}>
                  Digital Experience by{' '}
                  <a
                    href="https://softgenz.kanniyakumarione.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: '#38bdf8',
                      fontWeight: 'bold',
                      textDecoration: 'none',
                    }}
                  >
                    SOFTGENZ
                  </a>
                </p>
              </div>
            </div>
          </footer>

          <div className="sticky-actions">
            <a className="sticky-call" href="tel:8220296610" aria-label="Call now">
              <i className="fas fa-phone" />
            </a>
            <a
              className="sticky-contact"
              href="https://wa.me/918220296610"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
            >
              <i className="fab fa-whatsapp" />
            </a>
          </div>
          <QuickBookingModal />
        </>
      )}

      <div id="toast" className="premium-toast">
        <div className="toast-indicator" />
        <div className="toast-icon" />
        <div className="toast-content">
          <div className="toast-title">Notification</div>
          <div className="toast-message" />
        </div>
      </div>
    </>
  );
}
