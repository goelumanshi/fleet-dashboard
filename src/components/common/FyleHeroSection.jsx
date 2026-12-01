import React, { useEffect, useRef, useState } from 'react';

/* ─── Injected Keyframes ─────────────────────────────────────────────────── */
const CSS = `
@keyframes fyle-phone-float {
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-7px); }
}

@keyframes fyle-sparkle {
  0%, 100% { transform: rotate(0deg) scale(1); opacity: 0.75; }
  50%       { transform: rotate(20deg) scale(1.25); opacity: 1; }
}

@keyframes fyle-glow {
  0%, 100% { opacity: 0.35; transform: scale(1); }
  50%       { opacity: 0.65; transform: scale(1.08); }
}

@keyframes fyle-chat-in {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes fyle-cursor {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
}

/* Smooth localized vertical float relative to card's fixed position */
@keyframes idle0 {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50%       { transform: translate3d(0, -8px, 0); }
}

@keyframes idle1 {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50%       { transform: translate3d(0, 8px, 0); }
}

@keyframes idle2 {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50%       { transform: translate3d(0, -9px, 0); }
}

@keyframes idle3 {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50%       { transform: translate3d(0, 9px, 0); }
}
`;

/* ─── 4-Pointed Sparkle ─────────────────────────────────────────────────── */
const Sparkle = ({ size = 28, color = '#ffffff', delay = '0s', dur = '3.5s', style = {} }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    style={{
      animation: `fyle-sparkle ${dur} ease-in-out ${delay} infinite`,
      filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.8))',
      display: 'block',
      ...style,
    }}
  >
    <path d="M12 1.5 L13.4 10.6 L22.5 12 L13.4 13.4 L12 22.5 L10.6 13.4 L1.5 12 L10.6 10.6 Z" fill={color} />
  </svg>
);

/* ─── Card Logos & Emblems ──────────────────────────────────────────────── */
const MastercardLogo = () => (
  <svg width="36" height="23" viewBox="0 0 38 24">
    <circle cx="13" cy="12" r="11" fill="#EB001B" />
    <circle cx="25" cy="12" r="11" fill="#F79E1B" />
    <path d="M19 4.8a11 11 0 0 1 0 14.4A11 11 0 0 1 19 4.8z" fill="#FF5F00" />
  </svg>
);

const VisaSignatureLogo = () => (
  <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
    <svg width="54" height="18" viewBox="0 0 54 18">
      <text x="0" y="15" fontFamily="'Times New Roman',serif" fontSize="19" fontWeight="800" fontStyle="italic" fill="#ffffff" letterSpacing="-0.5">
        VISA
      </text>
    </svg>
    <span style={{ fontSize: 6.5, color: 'rgba(255,255,255,0.6)', letterSpacing: 0.8, textTransform: 'capitalize', marginTop: -2 }}>
      Signature
    </span>
  </div>
);

const CapitalOneWordmark = () => (
  <svg width="78" height="18" viewBox="0 0 78 18">
    <text x="0" y="14" fontFamily="'Trebuchet MS', 'Arial', sans-serif" fontSize="12" fontWeight="700" fontStyle="italic" fill="#ffffff" letterSpacing="0.2">
      CapitalOne
    </text>
  </svg>
);

const EMVChip = ({ color = '#c8a452' }) => (
  <div style={{
    width: 31,
    height: 23,
    borderRadius: 4,
    flexShrink: 0,
    background: `linear-gradient(135deg, ${color}, #8d7030)`,
    boxShadow: '0 1px 3px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.3)',
    position: 'relative',
    overflow: 'hidden',
  }}>
    <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1, background: 'rgba(0,0,0,0.22)', transform: 'translateX(-50%)' }} />
    <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 1, background: 'rgba(0,0,0,0.22)', transform: 'translateY(-50%)' }} />
    <div style={{ position: 'absolute', inset: 3, border: '0.5px solid rgba(0,0,0,0.15)', borderRadius: 2 }} />
  </div>
);

const ContactlessWaves = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'flex-end' }}>
    {[8, 12, 16].map((r, i) => (
      <div key={i} style={{
        width: r,
        height: r,
        border: '1.5px solid rgba(255,255,255,0.45)',
        borderRadius: '50%',
        borderLeft: 'none',
        borderBottom: 'none',
        transform: 'rotate(-45deg)',
      }} />
    ))}
  </div>
);

/* ─── Individual Credit Card ─────────────────────────────────────────────── */
const CARD_WIDTH = 232;
const CARD_HEIGHT = Math.round(CARD_WIDTH * (53.98 / 85.6)); // ~146px

const CreditCardItem = ({
  id,
  type,
  fx,
  fy,
  phase,
  popDelay,
  idleKf,
  idleDur,
}) => {
  const [hover, setHover] = useState({
    active: false,
    rotX: 0,
    rotY: 0,
    glareX: 50,
    glareY: 50,
  });

  const handlePointerMove = (e) => {
    if (phase !== 'idle') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.touches && e.touches[0] ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches && e.touches[0] ? e.touches[0].clientY : e.clientY;
    const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

    // Dynamic 3D edge rotation tracking user's arrow:
    // Arrow moves left -> rotY negative (left edge rotates towards user)
    // Arrow moves right -> rotY positive (right edge rotates towards user)
    // Arrow moves up -> rotX positive (top edge rotates towards user)
    // Arrow moves down -> rotX negative (bottom edge rotates towards user)
    const rotY = (x - 0.5) * 32; // ±16 deg
    const rotX = -(y - 0.5) * 24; // ±12 deg

    setHover({
      active: true,
      rotX: parseFloat(rotX.toFixed(2)),
      rotY: parseFloat(rotY.toFixed(2)),
      glareX: Math.round(x * 100),
      glareY: Math.round(y * 100),
    });
  };

  const handlePointerLeave = () => {
    setHover({
      active: false,
      rotX: 0,
      rotY: 0,
      glareX: 50,
      glareY: 50,
    });
  };

  /* Outer container handles position ONLY — locked permanently at (fx, fy) once flown */
  let outerTransform = `translate(${fx}px, ${fy}px) scale(1)`;
  let outerOpacity = 1;
  let outerTransition = `transform 0.75s cubic-bezier(0.34, 1.35, 0.64, 1) ${popDelay * 0.25}s, opacity 0.3s ease`;

  if (phase === 'hidden') {
    outerTransform = 'translate(0px, 0px) scale(0)';
    outerOpacity = 0;
    outerTransition = 'none';
  } else if (phase === 'pop') {
    outerTransform = 'translate(0px, 0px) scale(1.04)';
    outerOpacity = 1;
    outerTransition = `opacity 0.28s ease ${popDelay}s, transform 0.45s cubic-bezier(0.34, 1.8, 0.64, 1) ${popDelay}s`;
  }

  const outerStyle = {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    position: 'absolute',
    left: '50%',
    top: '50%',
    marginLeft: -CARD_WIDTH / 2,
    marginTop: -CARD_HEIGHT / 2,
    transform: outerTransform,
    opacity: outerOpacity,
    transition: outerTransition,
    zIndex: hover.active && phase === 'idle' ? 40 : (phase === 'pop' ? 8 : (phase === 'fly' ? 5 : 4)),
    pointerEvents: phase === 'idle' ? 'auto' : 'none',
    willChange: 'transform, opacity',
  };

  /* Inner container handles 3D edge tilt, float, and interactive glare */
  let innerTransform = 'translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  let innerAnimation = phase === 'idle' ? `${idleKf} ${idleDur}s ease-in-out infinite` : 'none';
  let innerTransition = 'transform 0.45s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.35s ease';
  let innerShadow = '0 24px 50px rgba(0,0,0,0.32), 0 6px 18px rgba(0,0,0,0.2)';

  if (hover.active && phase === 'idle') {
    innerTransform = `translate3d(0, -12px, 30px) rotateX(${hover.rotX}deg) rotateY(${hover.rotY}deg) scale3d(1.08, 1.08, 1.08)`;
    innerAnimation = 'none';
    innerTransition = 'transform 0.07s ease-out, box-shadow 0.2s ease';
    innerShadow = '0 40px 80px rgba(0,0,0,0.52), 0 14px 32px rgba(0,0,0,0.28)';
  }

  const innerStyle = {
    width: '100%',
    height: '100%',
    borderRadius: 14,
    position: 'relative',
    transform: innerTransform,
    animation: innerAnimation,
    transition: innerTransition,
    boxShadow: innerShadow,
    cursor: phase === 'idle' ? 'grab' : 'default',
    transformOrigin: 'center center',
    transformStyle: 'preserve-3d',
    perspective: 1000,
    willChange: 'transform, box-shadow',
  };

  return (
    <div style={outerStyle}>
      <div
        onMouseMove={handlePointerMove}
        onMouseEnter={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        onTouchStart={handlePointerMove}
        onTouchMove={handlePointerMove}
        onTouchEnd={handlePointerLeave}
        style={innerStyle}
      >
        {/* Specular Glare Sheen tracking user arrow */}
        {hover.active && phase === 'idle' && (
          <div style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 14,
            background: `radial-gradient(circle at ${hover.glareX}% ${hover.glareY}%, rgba(255,255,255,0.42) 0%, transparent 65%)`,
            pointerEvents: 'none',
            zIndex: 20,
          }} />
        )}
      {/* ── CARD 1: CITI STRATA PREMIER (Top Left) ── */}
      {type === 'citi' && (
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, #7c838b 0%, #515860 40%, #363c43 75%, #24282c 100%)',
          borderRadius: 14,
          border: '1.5px solid rgba(220,225,230,0.4)',
          padding: '12px 15px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
        }}>
          {/* Subtle concentric wave lines */}
          <svg style={{ position: 'absolute', right: -20, top: -10, width: 220, height: 180, opacity: 0.22, pointerEvents: 'none' }}>
            {[30, 50, 70, 90, 110, 130, 150, 170].map((r, i) => (
              <circle key={i} cx="180" cy="80" r={r} fill="none" stroke="#ffffff" strokeWidth="1" />
            ))}
          </svg>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, transparent 60%)', pointerEvents: 'none' }} />

          {/* Top Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 900, color: '#ffffff', letterSpacing: -0.5 }}>citi</span>
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
                <span style={{ fontSize: 7, fontWeight: 700, color: 'rgba(255,255,255,0.7)', letterSpacing: 0.8 }}>STRATA</span>
                <span style={{ fontSize: 6.5, fontWeight: 600, color: 'rgba(255,255,255,0.5)', letterSpacing: 0.5 }}>PREMIER</span>
              </div>
            </div>
          </div>

          {/* Chip & NFC */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, position: 'relative', zIndex: 1 }}>
            <EMVChip color="#c2a450" />
            <ContactlessWaves />
          </div>

          {/* Bottom */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', position: 'relative', zIndex: 1 }}>
            <span style={{ fontSize: 8.5, fontWeight: 700, color: 'rgba(255,255,255,0.85)', letterSpacing: 1.2, textTransform: 'uppercase' }}>
              LINDA WALKER
            </span>
            <MastercardLogo />
          </div>
        </div>
      )}

      {/* ── CARD 2: WELLS FARGO AUTOGRAPH JOURNEY (Bottom Left) ── */}
      {type === 'wellsfargo' && (
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, #421019 0%, #20050a 45%, #63121f 85%, #8f192b 100%)',
          borderRadius: 14,
          border: '1.5px solid rgba(255,255,255,0.18)',
          padding: '12px 15px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
        }}>
          {/* Metallic horizontal division line */}
          <div style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: '52%',
            height: 2,
            background: 'linear-gradient(90deg, transparent 0%, rgba(212,175,95,0.6) 30%, rgba(212,175,95,0.8) 70%, transparent 100%)',
          }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.14) 0%, transparent 60%)', pointerEvents: 'none' }} />

          {/* Top Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
            <span style={{ fontSize: 9.5, fontFamily: 'Georgia, serif', fontWeight: 800, color: '#ffffff', letterSpacing: 0.5 }}>
              WELLS FARGO
            </span>
            <div style={{ textAlign: 'right', lineHeight: 1.1 }}>
              <div style={{ fontSize: 8, fontWeight: 700, color: '#fca5a5', letterSpacing: 0.8 }}>AUTOGRAPH</div>
              <div style={{ fontSize: 8, fontStyle: 'italic', fontFamily: 'Georgia, serif', color: '#fecdd3' }}>Journey</div>
            </div>
          </div>

          {/* Chip & NFC */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, position: 'relative', zIndex: 1 }}>
            <EMVChip color="#b89345" />
            <ContactlessWaves />
          </div>

          {/* Bottom */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', position: 'relative', zIndex: 1 }}>
            <span style={{ fontSize: 8.5, fontWeight: 700, color: 'rgba(255,255,255,0.85)', letterSpacing: 1.2, textTransform: 'uppercase' }}>
              MARY WELLS
            </span>
            <VisaSignatureLogo />
          </div>
        </div>
      )}

      {/* ── CARD 3: CHASE SAPPHIRE PREFERRED (Top Right) ── */}
      {type === 'sapphire' && (
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, #0d284a 0%, #093c6e 40%, #051d38 80%, #010e1e 100%)',
          borderRadius: 14,
          border: '1.5px solid rgba(125,190,255,0.3)',
          padding: '12px 15px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
        }}>
          {/* Luminous laser streak lines */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
            <line x1="20" y1="140" x2="210" y2="10" stroke="rgba(56,189,248,0.5)" strokeWidth="1.5" />
            <line x1="60" y1="140" x2="230" y2="40" stroke="rgba(56,189,248,0.35)" strokeWidth="1" />
            <line x1="160" y1="140" x2="10" y2="20" stroke="rgba(125,211,252,0.4)" strokeWidth="1.2" />
          </svg>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.16) 0%, transparent 60%)', pointerEvents: 'none' }} />

          {/* Top Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, position: 'relative', zIndex: 1 }}>
            {/* Chase Octagon */}
            <div style={{
              width: 15,
              height: 15,
              border: '2px solid #ffffff',
              borderRadius: 2,
              transform: 'rotate(45deg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <div style={{ width: 5, height: 5, background: '#ffffff', borderRadius: 1 }} />
            </div>
            <div style={{ lineHeight: 1 }}>
              <div style={{ fontSize: 8.5, fontWeight: 800, color: '#ffffff', letterSpacing: 0.8 }}>SAPPHIRE</div>
              <div style={{ fontSize: 6.5, fontWeight: 600, color: 'rgba(255,255,255,0.6)', letterSpacing: 0.5 }}>PREFERRED</div>
            </div>
          </div>

          {/* Chip & NFC */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, position: 'relative', zIndex: 1 }}>
            <EMVChip color="#c29d40" />
            <ContactlessWaves />
          </div>

          {/* Bottom */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', position: 'relative', zIndex: 1 }}>
            <span style={{ fontSize: 8.5, fontWeight: 700, color: 'rgba(255,255,255,0.85)', letterSpacing: 1.2, textTransform: 'uppercase' }}>
              D. BARRETT
            </span>
            <VisaSignatureLogo />
          </div>
        </div>
      )}

      {/* ── CARD 4: CAPITAL ONE SPARK BUSINESS (Bottom Right) ── */}
      {type === 'capitalone' && (
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 75% 30%, #157347 0%, #0c4a2d 45%, #062b1a 80%, #03170e 100%)',
          borderRadius: 14,
          border: '1.5px solid rgba(74,222,128,0.25)',
          padding: '12px 15px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%)', pointerEvents: 'none' }} />

          {/* Top Header */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', position: 'relative', zIndex: 1 }}>
            <CapitalOneWordmark />
          </div>

          {/* Chip & NFC */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, position: 'relative', zIndex: 1 }}>
            <EMVChip color="#a3c48a" />
            <ContactlessWaves />
          </div>

          {/* Bottom */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ fontSize: 9.5, fontWeight: 800, color: '#ffffff', letterSpacing: 1.5, textTransform: 'uppercase', lineHeight: 1 }}>
              SPARK
            </div>
            <div style={{ fontSize: 7, fontWeight: 700, color: 'rgba(255,255,255,0.7)', letterSpacing: 1, textTransform: 'uppercase', marginTop: 1 }}>
              BUSINESS
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
};

/* ─── Phone Mockup with Complete 7-Message Flow ─────────────────────────── */
const PhoneMockup = () => {
  const [vis, setVis] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setVis(1), 600),   // Receipt image
      setTimeout(() => setVis(2), 1400),  // AI match message
      setTimeout(() => setVis(3), 2200),  // Missing info prompt
      setTimeout(() => setVis(4), 3100),  // User: CAS building, Plumbing
      setTimeout(() => setVis(5), 4000),  // AI confirmation request
      setTimeout(() => setVis(6), 4900),  // User: Yes, confirm
      setTimeout(() => setVis(7), 5800),  // AI: Expense locked in!
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const bAnim = { animation: 'fyle-chat-in 0.35s ease forwards' };

  return (
    <div style={{
      width: 242,
      height: 494,
      borderRadius: 42,
      background: '#ffffff',
      overflow: 'hidden',
      flexShrink: 0,
      boxShadow: '0 0 0 1.5px rgba(0,0,0,0.08), 0 32px 64px rgba(225,29,72,0.12), 0 8px 24px rgba(0,0,0,0.12)',
      display: 'flex',
      flexDirection: 'column',
      animation: 'fyle-phone-float 4.2s ease-in-out infinite',
      position: 'relative',
      zIndex: 10,
    }}>
      {/* ── Status Bar (Full-bleed) ── */}
      <div style={{
        height: 44,
        background: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 18px',
        flexShrink: 0,
        position: 'relative',
      }}>
        <span style={{ fontSize: 10, fontWeight: 700, color: '#0f172a', letterSpacing: 0.3 }}>9:41</span>

        {/* Dynamic Island */}
        <div style={{
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
          top: 9,
          width: 84,
          height: 25,
          borderRadius: 16,
          background: '#000000',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 5,
        }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#1c1c1e', border: '1px solid #333' }} />
          <div style={{ width: 4.5, height: 4.5, borderRadius: '50%', background: '#1c1c1e' }} />
        </div>

        {/* Icons */}
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          {/* Signal */}
          <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
            <rect x="0" y="7" width="2" height="2" rx="0.4" fill="#0f172a" />
            <rect x="3" y="4.8" width="2" height="4.2" rx="0.4" fill="#0f172a" />
            <rect x="6" y="2.6" width="2" height="6.4" rx="0.4" fill="#0f172a" />
            <rect x="9" y="0.5" width="2" height="8.5" rx="0.4" fill="#0f172a" />
          </svg>

          {/* Authentic iOS WiFi Icon */}
          <svg width="13" height="10" viewBox="0 0 24 18" fill="none">
            <path d="M1.5 5.5C4.5 2.5 8.5 1 12 1s7.5 1.5 10.5 4.5" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M5 9C7 7 9.5 6 12 6s5 1 7 3" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M8.5 12.5C9.5 11.5 10.7 11 12 11s2.5 0.5 3.5 1.5" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="12" cy="16" r="1.5" fill="#0f172a" />
          </svg>

          {/* Authentic iOS Battery with Green Charge */}
          <svg width="19" height="10" viewBox="0 0 22 11" fill="none">
            <rect x="0.5" y="0.5" width="18" height="10" rx="3" stroke="#0f172a" strokeWidth="1" />
            <rect x="19.5" y="3.5" width="1.5" height="4" rx="0.75" fill="#0f172a" />
            <rect x="2" y="2" width="13" height="7" rx="1.8" fill="#34c759" />
          </svg>
        </div>
      </div>

      {/* ── App Header (Zaggle Fleet) ── */}
      <div style={{
        background: '#ffffff',
        padding: '6px 14px 8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        borderBottom: '0.5px solid #f1f5f9',
        flexShrink: 0,
      }}>
        <div style={{ position: 'absolute', left: 14, color: '#007aff', fontSize: 18, fontWeight: 300, cursor: 'pointer' }}>‹</div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {/* Zaggle Corporate Logo Avatar */}
          <div style={{
            width: 28,
            height: 28,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #e11d48 0%, #be123c 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 2,
            boxShadow: '0 2px 8px rgba(225,29,72,0.32)',
          }}>
            <svg width="15" height="15" viewBox="0 0 20 20" fill="none">
              <path d="M3.5 4.5H16.5L6.5 15.5H16.5" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span style={{ fontSize: 8.5, fontWeight: 700, color: '#0f172a' }}>Zaggle Fleet ›</span>
        </div>
      </div>

      {/* ── Chat Feed ── */}
      <div style={{
        flex: 1,
        background: '#ffffff',
        padding: '8px 10px',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        overflowY: 'auto',
      }}>
        {/* Msg 1: Receipt Photo */}
        {vis >= 1 && (
          <div style={{ alignSelf: 'flex-end', ...bAnim }}>
            <div style={{
              width: 90,
              height: 52,
              borderRadius: '10px 10px 2px 10px',
              background: 'linear-gradient(145deg, #d8b488, #ab8256)',
              padding: '4px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <div style={{
                background: '#ffffff',
                width: '100%',
                height: '100%',
                borderRadius: 4,
                padding: '3px 4px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}>
                <div style={{ height: 2, background: '#334155', width: '60%' }} />
                <div style={{ display: 'flex', gap: 1, height: 10, alignItems: 'center', justifyContent: 'center' }}>
                  {[2, 1, 3, 1, 2, 4, 1, 2, 3, 1, 2].map((w, i) => (
                    <div key={i} style={{ width: w, height: 9, background: '#0f172a' }} />
                  ))}
                </div>
                <div style={{ fontSize: 5, color: '#64748b', textAlign: 'center', fontFamily: 'monospace' }}>RECEIPT #4829</div>
              </div>
            </div>
          </div>
        )}

        {/* Msg 2: AI Matched Receipt */}
        {vis >= 2 && (
          <div style={{ alignSelf: 'flex-start', maxWidth: '86%', ...bAnim }}>
            <div style={{
              background: '#f1f5f9',
              borderRadius: '10px 10px 10px 2px',
              padding: '6px 9px',
              fontSize: 8,
              color: '#0f172a',
              lineHeight: 1.45,
            }}>
              Receipt matched to the expense.<br />
              <span style={{ fontWeight: 700 }}>Amount: $396.14</span><br />
              Date: February 7, 2025
            </div>
          </div>
        )}

        {/* Msg 3: Missing Info Prompt */}
        {vis >= 3 && (
          <div style={{ alignSelf: 'flex-start', maxWidth: '86%', ...bAnim }}>
            <div style={{
              background: '#f1f5f9',
              borderRadius: '10px 10px 10px 2px',
              padding: '6px 9px',
              fontSize: 8,
              color: '#0f172a',
              lineHeight: 1.45,
            }}>
              We're missing some info! Please add the Project and Cost code for this expense.
            </div>
          </div>
        )}

        {/* Msg 4: User Reply 1 */}
        {vis >= 4 && (
          <div style={{ alignSelf: 'flex-end', ...bAnim }}>
            <div style={{
              background: '#007aff',
              borderRadius: '10px 10px 2px 10px',
              padding: '5px 9px',
              fontSize: 8,
              color: '#ffffff',
              fontWeight: 600,
            }}>
              CAS building, Plumbing
            </div>
          </div>
        )}

        {/* Msg 5: AI Confirm */}
        {vis >= 5 && (
          <div style={{ alignSelf: 'flex-start', maxWidth: '86%', ...bAnim }}>
            <div style={{
              background: '#f1f5f9',
              borderRadius: '10px 10px 10px 2px',
              padding: '6px 9px',
              fontSize: 8,
              color: '#0f172a',
              lineHeight: 1.4,
            }}>
              Please confirm or adjust the following: Project: CAS building Cost code: Plumbing
            </div>
          </div>
        )}

        {/* Msg 6: User Reply 2 */}
        {vis >= 6 && (
          <div style={{ alignSelf: 'flex-end', ...bAnim }}>
            <div style={{
              background: '#007aff',
              borderRadius: '10px 10px 2px 10px',
              padding: '5px 9px',
              fontSize: 8,
              color: '#ffffff',
              fontWeight: 600,
            }}>
              Yes, confirm
            </div>
          </div>
        )}

        {/* Msg 7: Expense Locked In */}
        {vis >= 7 && (
          <div style={{ alignSelf: 'flex-start', maxWidth: '86%', ...bAnim }}>
            <div style={{
              background: '#f1f5f9',
              borderRadius: '10px 10px 10px 2px',
              padding: '6px 9px',
              fontSize: 8,
              color: '#0f172a',
              lineHeight: 1.4,
            }}>
              Expense locked in! Thanks for the details.
            </div>
          </div>
        )}
      </div>

      {/* ── SMS Bottom Bar ── */}
      <div style={{
        background: '#ffffff',
        borderTop: '0.5px solid #e2e8f0',
        padding: '6px 10px',
        display: 'flex',
        gap: 6,
        alignItems: 'center',
        flexShrink: 0,
      }}>
        <div style={{
          width: 20,
          height: 20,
          borderRadius: '50%',
          border: '1.5px solid #94a3b8',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 12,
          color: '#64748b',
        }}>
          +
        </div>
        <div style={{
          flex: 1,
          height: 24,
          borderRadius: 12,
          border: '1px solid #cbd5e1',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: 9,
          fontSize: 8,
          color: '#94a3b8',
        }}>
          SMS
          <span style={{ animation: 'fyle-cursor 1s step-end infinite', marginLeft: 1, color: '#007aff' }}>|</span>
        </div>
        <span style={{ fontSize: 12, color: '#64748b' }}>🎤</span>
      </div>

      {/* Home Indicator */}
      <div style={{ height: 16, background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 64, height: 3.5, borderRadius: 2, background: 'rgba(15,23,42,0.2)' }} />
      </div>
    </div>
  );
};

/* ─── Card Definitions: EXACT Stagger from Screenshot ─────────────────────── */
/*
  Screenshot layout coordinates (from phone center at 0, 0):
  1. Top Left: Citi Strata Premier (highest card)
     fx = -310, fy = -105 (0deg rotation)
  2. Top Right: Chase Sapphire Preferred (slightly lower than Citi)
     fx = +315, fy = -55 (0deg rotation)
  3. Bottom Left: Wells Fargo Autograph Journey (aligned around middle)
     fx = -310, fy = +95 (0deg rotation)
  4. Bottom Right: Capital One Spark Business (lowest card)
     fx = +315, fy = +145 (0deg rotation)
*/
const CARDS_DATA = [
  { id: 0, type: 'citi', fx: -310, fy: -105, idleKf: 'idle0', idleDur: 5.6, popDelay: 0 },
  { id: 1, type: 'sapphire', fx: 315, fy: -55, idleKf: 'idle2', idleDur: 5.4, popDelay: 0.16 },
  { id: 2, type: 'wellsfargo', fx: -310, fy: 95, idleKf: 'idle1', idleDur: 6.2, popDelay: 0.32 },
  { id: 3, type: 'capitalone', fx: 315, fy: 145, idleKf: 'idle3', idleDur: 6.8, popDelay: 0.48 },
];

/* ─── Main Export Component ──────────────────────────────────────────────── */
export const FyleHeroSection = () => {
  const sectionRef = useRef(null);
  const [phase, setPhase] = useState('hidden'); // 'hidden' → 'pop' → 'fly' → 'idle'
  const [mp, setMp] = useState({ x: 0, y: 0 });

  /* Inject keyframes once */
  useEffect(() => {
    if (!document.querySelector('[data-fyle]')) {
      const s = document.createElement('style');
      s.setAttribute('data-fyle', '1');
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    return () => {
      const el = document.querySelector('[data-fyle]');
      if (el) el.remove();
    };
  }, []);

  /* Trigger animations on scroll */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      obs.disconnect();

      // Step 1: Pop up one by one behind the phone
      setPhase('pop');

      // Step 2: Separate and fly out to exact positions
      setTimeout(() => setPhase('fly'), 650);

      // Step 3: Idle smooth floating animations at final positions
      setTimeout(() => setPhase('idle'), 1500);
    }, { threshold: 0.2 });

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    const r = sectionRef.current.getBoundingClientRect();
    setMp({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMp({ x: 0, y: 0 })}
      style={{
        background: 'linear-gradient(160deg, #fff5f7 0%, #ffffff 45%, #fdf2f4 100%)',
        position: 'relative',
        overflow: 'hidden',
        padding: '76px 24px 68px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        borderRadius: 24,
        marginTop: 36,
        border: '1px solid rgba(225,29,72,0.08)',
        boxShadow: '0 4px 32px rgba(225,29,72,0.04)',
      }}
    >
      {/* Red ambient glows for site uniformity */}
      <div style={{
        position: 'absolute',
        bottom: -80,
        right: -60,
        width: 520,
        height: 520,
        borderRadius: '50%',
        pointerEvents: 'none',
        background: 'radial-gradient(circle, rgba(225,29,72,0.14) 0%, rgba(190,18,60,0.05) 50%, transparent 70%)',
        animation: 'fyle-glow 5s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute',
        top: -60,
        left: -60,
        width: 380,
        height: 380,
        borderRadius: '50%',
        pointerEvents: 'none',
        background: 'radial-gradient(circle, rgba(225,29,72,0.07) 0%, transparent 70%)',
        animation: 'fyle-glow 6.5s ease-in-out 1s infinite',
      }} />

      {/* Section Header */}
      <div style={{ textAlign: 'center', marginBottom: 48, position: 'relative', zIndex: 2 }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 7,
          background: 'rgba(225,29,72,0.08)',
          border: '1px solid rgba(225,29,72,0.2)',
          borderRadius: 20,
          padding: '5px 14px',
          marginBottom: 16,
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#e11d48', boxShadow: '0 0 8px rgba(225,29,72,0.7)' }} />
          <span style={{ fontSize: 11, fontWeight: 700, color: '#e11d48', letterSpacing: 1.2 }}>AI-POWERED MATCHING</span>
        </div>
        <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 800, color: '#0f172a', margin: 0, letterSpacing: '-0.5px', lineHeight: 1.25 }}>
          Snap a receipt. We'll match it.
        </h2>
        <p style={{ fontSize: 14, color: '#64748b', marginTop: 10, maxWidth: 420, lineHeight: 1.65, marginLeft: 'auto', marginRight: 'auto' }}>
          Zaggle Fleet auto-matches fuel & toll receipts to card transactions in real time — no manual entry, ever.
        </p>
      </div>

      {/* ── Main Stage (940px × 540px) ── */}
      <div style={{
        position: 'relative',
        width: 940,
        maxWidth: '100%',
        height: 540,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2,
        transform: `translate(${mp.x * 5}px, ${mp.y * 3}px)`,
        transition: 'transform 0.2s ease',
      }}>
        {/* 4 Credit Cards */}
        {CARDS_DATA.map(c => (
          <CreditCardItem key={c.id} {...c} phase={phase} />
        ))}

        {/* Center Phone Mockup */}
        <div style={{
          position: 'relative',
          zIndex: 10,
          transform: `translate(${mp.x * -3}px, ${mp.y * -2}px)`,
          transition: 'transform 0.2s ease',
          filter: 'drop-shadow(0 24px 44px rgba(225,29,72,0.12))',
        }}>
          <PhoneMockup />
        </div>

        {/* ── Sparkles matching screenshot positions ── */}
        {/* Sparkle 1: Top Right above Sapphire */}
        <div style={{
          position: 'absolute',
          top: 24,
          right: '27%',
          zIndex: 11,
          transform: `translate(${mp.x * 24}px, ${mp.y * 18}px)`,
          transition: 'transform 0.1s ease',
        }}>
          <Sparkle size={32} color="#ffffff" delay="0s" />
        </div>

        {/* Sparkle 2: Bottom Left between Wells Fargo and Phone */}
        <div style={{
          position: 'absolute',
          bottom: 70,
          left: '28%',
          zIndex: 11,
          transform: `translate(${mp.x * 24}px, ${mp.y * 18}px)`,
          transition: 'transform 0.1s ease',
        }}>
          <Sparkle size={20} color="#ffffff" delay="1.5s" />
        </div>
      </div>

      {/* Feature Strip */}
      <div style={{
        marginTop: 52,
        display: 'flex',
        gap: 36,
        flexWrap: 'wrap',
        justifyContent: 'center',
        position: 'relative',
        zIndex: 2,
      }}>
        {[
          { label: 'Receipt OCR', desc: 'Auto-extract amount, vendor, date' },
          { label: 'Instant Match', desc: 'Paired to card txn in < 2 sec' },
          { label: 'Policy Guard', desc: 'MCC rules enforced at swipe' },
        ].map(f => (
          <div key={f.label} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: 10,
              flexShrink: 0,
              background: 'rgba(225,29,72,0.08)',
              border: '1px solid rgba(225,29,72,0.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#e11d48' }} />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', marginBottom: 2 }}>{f.label}</div>
              <div style={{ fontSize: 12, color: '#94a3b8', lineHeight: 1.45 }}>{f.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
