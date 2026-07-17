'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

type Office = { en: string; ar: string; country_en: string; country_ar: string; href?: string };

const offices: Office[] = [
  { en: 'Arab World and Arabic Language Regional Office', ar: 'المكتب الإقليمي للعالم العربي واللغة العربية', country_en: 'Jordan', country_ar: 'الأردن' },
  { en: 'Southern African Regional Office of Astronomy for Development', ar: 'المكتب الإقليمي للجنوب الأفريقي لعلم الفلك للتنمية', country_en: 'Zambia', country_ar: 'زامبيا', href: '/southern-african' },
  { en: 'The West African Regional Office', ar: 'المكتب الإقليمي لغرب إفريقيا', country_en: 'Nigeria', country_ar: 'نيجيريا', href: 'https://awroad.com/west-africa/' },
  { en: 'East African Regional Office of Astronomy for Development', ar: 'المكتب الإقليمي لشرق إفريقيا لعلم الفلك من أجل التنمية', country_en: 'Ethiopia', country_ar: 'إثيوبيا', href: 'https://awroad.com/east-african/' },
  { en: 'The South East Asia Regional Node', ar: 'المكتب الإقليمي لجنوب شرق آسيا', country_en: 'Thailand', country_ar: 'تايلاند', href: '/south-east-asia' },
  { en: 'The East Asia Regional Node and Chinese Language Expertise Centre', ar: 'مركز شرق آسيا الإقليمي وخبراء اللغة الصينية', country_en: 'China', country_ar: 'الصين', href: '/east-asia' },
  { en: 'The Andean Regional Office', ar: 'مكتب الأنديز الإقليمي', country_en: 'Argentina', country_ar: 'الأرجنتين' },
  { en: 'Europe Regional Node', ar: 'المكتب الإقليمي لأوروبا', country_en: 'Netherlands', country_ar: 'هولندا' },
  { en: 'North America Regional Node', ar: 'المكتب الإقليمي لأمريكا الشمالية', country_en: 'United States', country_ar: 'الولايات المتحدة' },
  { en: 'Portuguese Language Centre', ar: 'مركز اللغة البرتغالية', country_en: 'Portugal', country_ar: 'البرتغال' },
  { en: 'South West and Central Asia Regional Node', ar: 'المكتب الإقليمي لجنوب غرب ووسط آسيا', country_en: 'Armenia', country_ar: 'أرمينيا', href: '/south-asia' },
];

const t = {
  en: { eyebrow: '— Our Network —', title: 'ROADs Network', th1: 'Regional Office / Node', th2: 'Host Country' },
  ar: { eyebrow: '— شبكتنا —', title: 'شبكة الرواد', th1: 'المكتب / المركز الإقليمي', th2: 'البلد المضيف' },
};

export default function RoadsNetworkPage() {
  const { locale } = useParams<{ locale: 'en' | 'ar' }>();
  const isRtl = locale === 'ar';
  const router = useRouter();
  const tx = t[locale] ?? t.en;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const STARS = Array.from({ length: 320 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.4 + 0.2, alpha: Math.random(),
      speed: Math.random() * 0.004 + 0.001,
    }));
    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      STARS.forEach((s) => {
        s.alpha += s.speed;
        if (s.alpha > 1 || s.alpha < 0) s.speed *= -1;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(27,36,88,${s.alpha.toFixed(2)})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    const onResize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, []);

  return (
    <main style={{ position: 'relative', minHeight: '100vh', background: '#FAFAF7', overflow: 'hidden' }}>
      <canvas ref={canvasRef} style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }} />
      <section style={{ position: 'relative', zIndex: 1, padding: '160px 0 100px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 28px' }} dir={isRtl ? 'rtl' : 'ltr'}>
          <div style={{ marginBottom: 48, textAlign: 'center' }}>
            <span style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#B8943A', fontFamily: isRtl ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}>
              {tx.eyebrow}
            </span>
            <h1 style={{ marginTop: 14, fontSize: 'clamp(28px, 4.5vw, 44px)', fontWeight: 800, background: 'linear-gradient(135deg, #1B2458 0%, #2D3A8C 60%, #B8943A 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', fontFamily: isRtl ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}>
              {tx.title}
            </h1>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.75)', border: '1px solid rgba(27,36,88,0.1)', borderRadius: 16, overflow: 'hidden', backdropFilter: 'blur(12px)', boxShadow: '0 0 40px rgba(27,36,88,0.08)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: isRtl ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(27,36,88,0.15)' }}>
                  <th style={{ textAlign: isRtl ? 'right' : 'left', padding: '16px 24px', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#2D3A8C' }}>{tx.th1}</th>
                  <th style={{ textAlign: isRtl ? 'right' : 'left', padding: '16px 24px', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#2D3A8C' }}>{tx.th2}</th>
                </tr>
              </thead>
              <tbody>
                {offices.map((o, i) => (
                  <tr
                    key={i}
                    onClick={() => { if (o.href) { o.href.startsWith('http') ? window.open(o.href, '_blank') : router.push(`/${locale}${o.href}`); }}}
                    style={{
                      borderBottom: i < offices.length - 1 ? '1px solid rgba(27,36,88,0.06)' : 'none',
                      cursor: o.href ? 'pointer' : 'default',
                      transition: 'background 0.2s ease',
                    }}
                    onMouseEnter={(e) => { if (o.href) (e.currentTarget as HTMLElement).style.background = 'rgba(27,36,88,0.06)'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                  >
                    <td style={{ padding: '16px 24px', fontSize: 14, color: o.href ? '#2D3A8C' : '#1B2458', fontWeight: o.href ? 700 : 400 }}>
                      {isRtl ? o.ar : o.en}{o.href && (isRtl ? ' ←' : ' →')}
                    </td>
                    <td style={{ padding: '16px 24px', fontSize: 14, color: '#5A6490' }}>{isRtl ? o.country_ar : o.country_en}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* ── Resources ── */}
          <div style={{ marginTop: 48, display: 'grid', gap: 14 }}>
            <a
            
              href="https://awroad.com/wp-content/uploads/2021/03/strategicplan-2020-2030-1.pdf"
              target="_blank" rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 22px', background: 'rgba(255,255,255,0.75)', border: '1px solid rgba(27,36,88,0.1)', borderRadius: 12, textDecoration: 'none', backdropFilter: 'blur(12px)', transition: 'border-color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(45,58,140,0.35)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(27,36,88,0.1)')}
            >
              <span style={{ fontSize: 20 }}>📄</span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#1B2458', fontFamily: isRtl ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}>{isRtl ? 'الخطة الاستراتيجية 2020-2030' : 'IAU Strategic Plan 2020–2030'}</div>
                <div style={{ fontSize: 12, color: '#5A6490', marginTop: 2 }}>PDF</div>
              </div>
            </a>
            
            <a
              href="https://astro4dev.org/"
              target="_blank" rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 22px', background: 'rgba(255,255,255,0.75)', border: '1px solid rgba(27,36,88,0.1)', borderRadius: 12, textDecoration: 'none', backdropFilter: 'blur(12px)', transition: 'border-color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(45,58,140,0.35)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(27,36,88,0.1)')}
            >
              <span style={{ fontSize: 20 }}>🌐</span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#1B2458', fontFamily: isRtl ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}>{isRtl ? 'موقع مكتب الفلك من أجل التنمية' : 'IAU Office of Astronomy for Development'}</div>
                <div style={{ fontSize: 12, color: '#5A6490', marginTop: 2 }}>astro4dev.org</div>
              </div>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
