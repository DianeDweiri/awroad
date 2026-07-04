'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { key: 'home',      href: '/' },
  { key: 'about',     href: '/about' },
  { key: 'network',   href: '/roads-network' },
  { key: 'news',      href: '/news' },
  { key: 'insights',   href: '/insights' },
  { key: 'steering',   href: '/steering-committee' },
  { key: 'gallery',    href: '/gallery' },
  { key: 'newsletters',href: '/newsletters' },
  { key: 'contact',    href: '/contact' },
];

const navLabels: Record<string, { en: string; ar: string }> = {
  home:      { en: 'Home',          ar: 'الرئيسية'    },
  about:     { en: 'About',         ar: 'عن المكتب'   },
  network:   { en: 'ROADs Network', ar: 'شبكة الرواد' },
  news:      { en: 'News',          ar: 'الأخبار'     },
  insights:    { en: 'Insights',           ar: 'رؤى'              },
  steering:    { en: 'Steering Committee', ar: 'اللجنة التوجيهية' },
  gallery:     { en: 'Gallery',            ar: 'معرض الصور'       },
  newsletters: { en: 'Newsletters',        ar: 'النشرات'          },
  contact:     { en: 'Contact',            ar: 'اتصل بنا'         },
};

export default function Header() {
  const pathname  = usePathname();
  const locale    = pathname.startsWith('/ar') ? 'ar' : 'en';
  const isRtl     = locale === 'ar';
  const other     = isRtl ? 'en' : 'ar';
  const [open,     setOpen]     = useState(false);
  const [homeOpen, setHomeOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered,  setHovered]  = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const localePath = (href: string) => `/${locale}${href}`;
  const switchPath = () => {
    const segs = pathname.split('/');
    segs[1] = other;
    return segs.join('/') || `/${other}`;
  };
  const isActive = (href: string) => {
    const full = localePath(href);
    return href === '/' ? pathname === full : pathname.startsWith(full);
  };

  return (
    <>
      <header
        dir={isRtl ? 'rtl' : 'ltr'}
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 100,
          transition: 'all 0.35s ease',
          background: scrolled ? 'rgba(250,250,247,0.92)' : 'rgba(250,250,247,0.6)',
          backdropFilter: 'blur(24px) saturate(180%)',
          WebkitBackdropFilter: 'blur(24px) saturate(180%)',
          borderBottom: scrolled ? '1px solid rgba(27,36,88,0.12)' : '1px solid transparent',
          boxShadow: scrolled ? '0 4px 32px rgba(27,36,88,0.08)' : 'none',
        }}
      >
        <div style={{
          maxWidth: 1280, margin: '0 auto',
          padding: '0 28px', height: 82,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>

          {/* ── Logo + Title ── */}
          <Link href={localePath('/')} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10,
              background: 'rgba(255,255,255,0.95)',
              borderRadius: 14, padding: '7px 14px',
              boxShadow: '0 2px 20px rgba(27,36,88,0.12), 0 0 0 1px rgba(27,36,88,0.08)',
            }}>
              <div style={{ position: 'relative', width: 48, height: 48, flexShrink: 0 }}>
                <Image src="/ROAD.png.png" alt="AW-ROAD" fill style={{ objectFit: 'contain' }} />
              </div>
              <div style={{ width: 1, height: 38, background: 'rgba(27,36,88,0.1)' }} />
              <div style={{ position: 'relative', width: 48, height: 48, flexShrink: 0 }}>
                <Image src="/IAU_logo.svg" alt="IAU" fill style={{ objectFit: 'contain' }} />
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{
                fontWeight: 800, fontSize: 19, letterSpacing: '0.08em',
                background: 'linear-gradient(135deg, #1B2458 0%, #2D3A8C 100%)',
                WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
              }}>AW-ROAD</span>
              <span style={{ fontSize: 10, color: '#B8943A', fontFamily: 'Inter, sans-serif', letterSpacing: '0.02em', fontWeight: 600 }}>
                Arab World Regional Office of Astronomy for Development
              </span>
              <span style={{ fontSize: 10, color: '#B8943A', fontFamily: 'Cairo, sans-serif', fontWeight: 600 }}>
                المكتب الإقليمي للعالم العربي للفلك من أجل التنمية
              </span>
            </div>
          </Link>

          {/* ── Desktop Nav ── */}
          <nav className="desk-nav" style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {navLinks.map(({ key, href }) => {
              const active   = isActive(href);
              const hovering = hovered === key;

              if (key === 'home') return (
                <div
                  key={key}
                  style={{ position: 'relative' }}
                  onMouseEnter={() => { setHovered(key); setHomeOpen(true); }}
                  onMouseLeave={() => { setHovered(null); setHomeOpen(false); }}
                >
                  <a href={localePath(href)} style={{
                    position: 'relative', display: 'block',
                    padding: '7px 14px', borderRadius: 8,
                    fontSize: 13.5, fontWeight: active ? 600 : 500,
                    textDecoration: 'none',
                    color: active ? '#1B2458' : homeOpen ? '#1B2458' : '#5A6490',
                    background: active ? 'rgba(27,36,88,0.08)' : homeOpen ? 'rgba(27,36,88,0.05)' : 'transparent',
                    transition: 'all 0.2s ease',
                    fontFamily: isRtl ? 'Cairo, sans-serif' : 'Inter, sans-serif',
                  }}>
                    {navLabels[key][locale]}
                    {active && <span style={{ position: 'absolute', bottom: 2, left: '50%', transform: 'translateX(-50%)', width: 20, height: 2, borderRadius: 2, background: 'linear-gradient(90deg, #1B2458, #2D3A8C)', boxShadow: '0 0 8px rgba(27,36,88,0.4)' }} />}
                  </a>
                  {homeOpen && (
                    <div style={{
                      position: 'absolute', top: '100%', left: 0,
                      minWidth: 210,
                      background: 'rgba(250,250,247,0.98)',
                      backdropFilter: 'blur(24px)',
                      border: '1px solid rgba(27,36,88,0.12)',
                      borderRadius: 12, padding: '8px', marginTop: 6,
                      boxShadow: '0 16px 48px rgba(27,36,88,0.12)',
                      zIndex: 200,
                    }}>
                      {[
                        { id: 'opening-speech',   en: 'Opening Speech',   ar: 'كلمة الافتتاح' },
                        { id: 'opening-ceremony', en: 'Opening Ceremony', ar: 'حفل الافتتاح'   },
                        { id: 'awroad-role',      en: 'AW-ROAD Role',     ar: 'دور المكتب'     },
                      ].map(item => (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          onClick={e => { e.preventDefault(); setHomeOpen(false); document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' }); }}
                          style={{ display: 'block', padding: '9px 14px', borderRadius: 8, fontSize: 13, textDecoration: 'none', color: '#5A6490', fontFamily: isRtl ? 'Cairo, sans-serif' : 'Inter, sans-serif', transition: 'all 0.15s ease' }}
                          onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#1B2458'; el.style.background = 'rgba(27,36,88,0.06)'; }}
                          onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#5A6490'; el.style.background = 'transparent'; }}
                        >
                          {isRtl ? item.ar : item.en}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );

              return (
                <Link
                  key={key}
                  href={localePath(href)}
                  onMouseEnter={() => setHovered(key)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    position: 'relative', padding: '7px 14px', borderRadius: 8,
                    fontSize: 13.5, fontWeight: active ? 600 : 500,
                    textDecoration: 'none',
                    color: active ? '#1B2458' : hovering ? '#1B2458' : '#5A6490',
                    background: active ? 'rgba(27,36,88,0.08)' : hovering ? 'rgba(27,36,88,0.05)' : 'transparent',
                    boxShadow: hovering ? '0 0 16px rgba(27,36,88,0.08)' : 'none',
                    transition: 'all 0.2s ease',
                    fontFamily: isRtl ? 'Cairo, sans-serif' : 'Inter, sans-serif',
                  }}
                >
                  {navLabels[key][locale]}
                  {active && <span style={{ position: 'absolute', bottom: 2, left: '50%', transform: 'translateX(-50%)', width: 20, height: 2, borderRadius: 2, background: 'linear-gradient(90deg, #1B2458, #2D3A8C)' }} />}
                  {hovering && !active && <span style={{ position: 'absolute', bottom: 2, left: '50%', transform: 'translateX(-50%)', width: 14, height: 2, borderRadius: 2, background: 'rgba(27,36,88,0.3)' }} />}
                </Link>
              );
            })}

            {/* Lang toggle */}
            <Link
              href={switchPath()}
              onMouseEnter={() => setHovered('lang')}
              onMouseLeave={() => setHovered(null)}
              style={{
                marginInlineStart: 16, padding: '7px 18px', borderRadius: 8,
                fontSize: 13, fontWeight: 700, textDecoration: 'none',
                border: '1px solid rgba(184,148,58,0.5)',
                color: '#B8943A',
                background: hovered === 'lang' ? 'rgba(184,148,58,0.1)' : 'rgba(184,148,58,0.05)',
                boxShadow: hovered === 'lang' ? '0 0 16px rgba(184,148,58,0.2)' : 'none',
                transition: 'all 0.2s ease',
                fontFamily: other === 'ar' ? 'Cairo, sans-serif' : 'Inter, sans-serif',
              }}
            >
              {other === 'ar' ? 'العربية' : 'English'}
            </Link>
          </nav>

          {/* Mobile burger */}
          <button className="burger" onClick={() => setOpen(!open)} style={{ background: 'none', border: 'none', color: '#1B2458', cursor: 'pointer', display: 'none', padding: 4 }}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div style={{ background: 'rgba(250,250,247,0.98)', backdropFilter: 'blur(24px)', borderTop: '1px solid rgba(27,36,88,0.1)', padding: '16px 28px 28px' }}>
            {navLinks.map(({ key, href }) => (
              <Link key={key} href={localePath(href)} onClick={() => setOpen(false)} style={{ display: 'block', padding: '12px 0', fontSize: 15, fontWeight: 500, textDecoration: 'none', color: isActive(href) ? '#1B2458' : '#5A6490', borderBottom: '1px solid rgba(27,36,88,0.07)', fontFamily: isRtl ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}>
                {navLabels[key][locale]}
              </Link>
            ))}
            <Link href={switchPath()} onClick={() => setOpen(false)} style={{ display: 'inline-block', marginTop: 16, padding: '7px 20px', borderRadius: 8, fontSize: 13, fontWeight: 700, textDecoration: 'none', border: '1px solid rgba(184,148,58,0.5)', color: '#B8943A', background: 'rgba(184,148,58,0.05)' }}>
              {other === 'ar' ? 'العربية' : 'English'}
            </Link>
          </div>
        )}
      </header>

      <div style={{ height: 82 }} />

      <style>{`
        @media (max-width: 900px) {
          .desk-nav { display: none !important; }
          .burger   { display: block !important; }
        }
      `}</style>
    </>
  );
}
