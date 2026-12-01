import React, { useState } from 'react';
import {
  RotateCcw,
  Eye,
  EyeOff,
  Copy,
  Check,
  Lock,
  Unlock,
  Radio,
  Fuel,
  Layers,
  Receipt,
  Wrench,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { useFleet } from '../../context/FleetContext';

export const HeroCard3D = ({ card }) => {
  const { toggleFreezeCard, addToast } = useFleet();
  const [isFlipped, setIsFlipped] = useState(false);
  const [showFullNumber, setShowFullNumber] = useState(false);
  const [showCvv, setShowCvv] = useState(false);
  const [copied, setCopied] = useState(false);

  // Interactive 3D tilt & glare state
  const [tilt, setTilt] = useState({
    x: 0,
    y: 0,
    glareX: 50,
    glareY: 50,
    isHovered: false,
  });

  if (!card) return null;

  const isFrozen = card.status === 'FROZEN';

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    // Calculate realistic tilt angle (-14deg to +14deg)
    const rotY = (x - 0.5) * 22;
    const rotX = -(y - 0.5) * 18;
    setTilt({
      x: rotX,
      y: rotY,
      glareX: x * 100,
      glareY: y * 100,
      isHovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({
      x: 0,
      y: 0,
      glareX: 50,
      glareY: 50,
      isHovered: false,
    });
  };

  const handleCopyCard = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(card.cardNumber.replace(/\s+/g, ''));
    setCopied(true);
    addToast('Card Number Copied', '16-digit Zaggle commercial card number copied.', 'info');
    setTimeout(() => setCopied(false), 2000);
  };

  const getCardIcon = () => {
    switch (card.cardType) {
      case 'FUEL':
        return Fuel;
      case 'FASTAG':
        return Layers;
      case 'EXPENSE':
        return Receipt;
      case 'MAINTENANCE':
        return Wrench;
      default:
        return Fuel;
    }
  };

  const CardTypeIcon = getCardIcon();

  return (
    <div className="flex flex-col items-center w-full select-none">
      {/* 3D Container with Physical Card Dimensions (ISO/IEC 7810 ID-1 standard ratio 1.586 : 1) */}
      <div
        className="perspective-1000 w-full max-w-[460px] aspect-card cursor-pointer relative"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div
          className="relative w-full h-full transform-style-3d"
          style={{
            transform: isFlipped
              ? `rotateY(${180 + (tilt.isHovered ? tilt.y : 0)}deg) rotateX(${tilt.isHovered ? tilt.x : 0}deg) ${tilt.isHovered ? 'translateY(-6px)' : ''}`
              : `rotateY(${tilt.isHovered ? tilt.y : 0}deg) rotateX(${tilt.isHovered ? tilt.x : 0}deg) ${tilt.isHovered ? 'translateY(-6px)' : ''}`,
            transition: tilt.isHovered ? 'transform 0.1s ease-out' : 'transform 0.6s cubic-bezier(0.25, 1, 0.35, 1)',
          }}
        >
          {/* ============================================================ */}
          {/* FRONT OF CARD — Original Elongated Commercial Credit Card     */}
          {/* ============================================================ */}
          <div
            className={`absolute inset-0 w-full h-full rounded-[18px] p-5 sm:p-6 flex flex-col justify-between backface-hidden shadow-2xl overflow-hidden border border-slate-700/80 bg-gradient-to-br from-zinc-900 via-stone-900 to-zinc-950 text-white ${
              isFrozen ? 'opacity-85' : ''
            }`}
            style={{
              boxShadow: tilt.isHovered
                ? '0 25px 45px -12px rgba(0, 0, 0, 0.65), 0 0 20px -2px rgba(225, 29, 72, 0.25)'
                : '0 15px 30px -8px rgba(0, 0, 0, 0.45)',
            }}
          >
            {/* Fine Laser-Etched Geometric Grid Texture */}
            <div
              className="absolute inset-0 opacity-[0.06] pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                backgroundSize: '18px 18px',
              }}
            />

            {/* Continuous Holographic Rainbow Foil Reflection */}
            <div className="absolute inset-0 animate-rainbow-foil pointer-events-none" />

            {/* Dynamic Interactive Glare / Light Reflection following Cursor */}
            <div
              className="absolute inset-0 pointer-events-none rounded-[18px] transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.04) 45%, transparent 70%)`,
                opacity: tilt.isHovered ? 1 : 0.25,
              }}
            />

            {/* Subtle Crimson Edge Highlight */}
            <div className="absolute -top-20 -right-20 w-52 h-52 rounded-full bg-rose-600/25 blur-3xl pointer-events-none" />

            {/* FROZEN STATE OVERLAY */}
            {isFrozen && (
              <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-[2.5px] z-30 flex flex-col items-center justify-center pointer-events-none rounded-[18px] border-2 border-rose-500/50">
                <div className="p-3 rounded-full bg-rose-500/20 border border-rose-400/50 text-rose-300 mb-1.5 animate-pulse">
                  <Lock className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold tracking-widest uppercase text-rose-200">
                  Card Temporarily Suspended
                </span>
                <span className="text-[11px] text-slate-400 mt-0.5 font-medium">
                  POS & Highway Toll Authorizations Blocked
                </span>
              </div>
            )}

            {/* TOP ROW: Zaggle Wordmark, Card Type, Contactless Wave & Live Status */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center border border-white/20 shadow-inner">
                  <CardTypeIcon className="w-4 h-4 text-white" strokeWidth={2} />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 leading-tight">
                    <span className="font-black tracking-tight text-base text-white">
                      ZAGGLE
                    </span>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-rose-600/30 text-rose-300 border border-rose-500/30 uppercase tracking-wider">
                      FLEET
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium block">
                    {card.subType}
                  </span>
                </div>
              </div>

              {/* Contactless Wave with animated pulse & Status Pill */}
              <div className="flex items-center gap-2.5">
                {/* Animated Contactless Indicator */}
                <div className="relative flex items-center justify-center w-5 h-5">
                  <div className="absolute inset-0 rounded-full bg-white/15 animate-nfc-pulse pointer-events-none" />
                  <Radio className="w-4 h-4 rotate-90 text-slate-300 relative z-10" />
                </div>

                {/* Status Pill */}
                <span
                  className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border flex items-center gap-1.5 tabular-nums ${
                    isFrozen
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isFrozen ? 'bg-amber-400' : 'bg-emerald-400 animate-pulse'
                    }`}
                  />
                  {card.status}
                </span>
              </div>
            </div>

            {/* MIDDLE ROW: Brushed Metallic Gold EMV Chip & Linked Truck Plate */}
            <div className="relative z-10 flex items-center justify-between my-auto">
              {/* Authentic Gold EMV Smart Chip with Laser Glint */}
              <div className="w-12 h-9 rounded-md bg-gradient-to-tr from-amber-200 via-amber-300 to-yellow-100 border border-amber-400/90 shadow-md flex items-center justify-center relative overflow-hidden animate-chip-glint">
                {/* Micro-etched smart chip contact channels */}
                <div className="w-8 h-6 border border-amber-800/30 rounded flex flex-col justify-around px-0.5">
                  <div className="h-[1px] bg-amber-800/35 w-full" />
                  <div className="h-[1px] bg-amber-800/35 w-full" />
                </div>
                <div className="absolute inset-y-0 left-1/2 w-[1px] bg-amber-800/25" />
              </div>

              {/* Assigned Vehicle Plate */}
              <div className="text-right">
                <span className="text-[9px] uppercase tracking-wider text-slate-400 block font-medium">
                  Assigned Vehicle
                </span>
                <span className="text-xs sm:text-sm font-mono font-bold text-slate-100 bg-white/10 px-2.5 py-0.5 rounded border border-white/15 shadow-sm inline-block mt-0.5">
                  {card.vehiclePlate}
                </span>
              </div>
            </div>

            {/* CARD NUMBER ROW: Embossed Lettering with Eye & Copy Actions */}
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span
                  className="font-mono text-lg sm:text-xl font-bold tracking-[0.18em] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] tabular-nums"
                  style={{ textShadow: '0 1px 2px rgba(0,0,0,0.8), 0 0 1px rgba(255,255,255,0.3)' }}
                >
                  {showFullNumber ? card.cardNumber : card.maskedNumber}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowFullNumber(!showFullNumber);
                    }}
                    className="p-1.5 rounded-lg hover:bg-white/15 text-slate-400 hover:text-white transition-colors"
                    title={showFullNumber ? 'Mask number' : 'Show full 16 digits'}
                  >
                    {showFullNumber ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyCard}
                    className="p-1.5 rounded-lg hover:bg-white/15 text-slate-400 hover:text-white transition-colors relative group/copy"
                    title="Copy card number"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* BOTTOM ROW: Cardholder Name, Expiry & Network Brand */}
            <div className="relative z-10 flex items-end justify-between pt-2 border-t border-white/10">
              <div>
                <span className="text-[9px] text-slate-400 tracking-wider uppercase block font-medium">
                  Cardholder / Driver
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-100 tracking-wider uppercase font-mono drop-shadow-sm">
                  {card.cardHolder}
                </span>
              </div>

              <div className="text-center">
                <span className="text-[9px] text-slate-400 tracking-wider uppercase block font-medium">
                  Valid Thru
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-100 font-mono tabular-nums">
                  {card.expiry}
                </span>
              </div>

              <div className="text-right">
                <div className="flex items-center gap-1 justify-end">
                  <span className="text-sm font-black tracking-wider text-white italic drop-shadow">
                    RuPay
                  </span>
                </div>
                <span className="text-[9px] text-slate-400 block uppercase font-semibold tracking-wider">
                  Commercial
                </span>
              </div>
            </div>
          </div>

          {/* ============================================================ */}
          {/* BACK OF CARD — Full Magnetic Stripe, Signature Strip & CVV   */}
          {/* ============================================================ */}
          <div
            className="absolute inset-0 w-full h-full rounded-[18px] p-5 sm:p-6 flex flex-col justify-between backface-hidden rotate-y-180 shadow-2xl overflow-hidden border border-slate-700/80 bg-gradient-to-br from-zinc-950 via-neutral-900 to-zinc-900 text-white"
            style={{
              boxShadow: tilt.isHovered
                ? '0 25px 45px -12px rgba(0, 0, 0, 0.65)'
                : '0 15px 30px -8px rgba(0, 0, 0, 0.45)',
            }}
          >
            {/* Continuous Holographic Rainbow Foil Reflection on Back */}
            <div className="absolute inset-0 animate-rainbow-foil pointer-events-none opacity-40" />

            {/* Interactive Glare on Back */}
            <div
              className="absolute inset-0 pointer-events-none rounded-[18px] transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 255, 255, 0.2) 0%, transparent 60%)`,
                opacity: tilt.isHovered ? 1 : 0.2,
              }}
            />

            {/* Black Magnetic Stripe */}
            <div className="-mx-5 sm:-mx-6 -mt-2 sm:-mt-3 h-11 bg-black/95 w-[calc(100%+2.5rem)] sm:w-[calc(100%+3rem)] border-y border-white/10 flex items-center px-4">
              <div className="h-[2px] bg-slate-800/80 w-full" />
            </div>

            {/* Signature Strip & CVV Security Box */}
            <div className="space-y-1 my-auto">
              <div className="flex items-center justify-between text-[9px] text-slate-400 uppercase font-medium">
                <span>Authorized Signature (Do Not Transfer)</span>
                <span>Security Code (CVV)</span>
              </div>
              <div className="flex items-center gap-3">
                {/* White Signature Panel with Security Hatching */}
                <div
                  className="flex-1 h-9 bg-slate-200 rounded flex items-center px-3 font-serif italic text-slate-800 text-sm font-semibold tracking-wider select-none shadow-inner"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(0,0,0,0.03) 4px, rgba(0,0,0,0.03) 8px)',
                  }}
                >
                  {card.cardHolder}
                </div>

                {/* CVV Box with Quick Toggle */}
                <div className="w-20 h-9 bg-white rounded flex items-center justify-between px-2.5 border border-slate-300 shadow-sm">
                  <span className="font-mono text-xs font-bold text-slate-900 tracking-widest tabular-nums">
                    {showCvv ? card.cvv : '•••'}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowCvv(!showCvv);
                    }}
                    className="text-slate-400 hover:text-slate-900 transition-colors p-0.5"
                    title={showCvv ? 'Hide CVV' : 'Reveal CVV'}
                  >
                    {showCvv ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Regulatory & Commercial Licensing Disclaimers */}
            <div className="pt-2 border-t border-white/10 text-[9px] text-slate-400 leading-normal space-y-1">
              <p>
                Issued by Zaggle Prepaid Ocean Services Ltd. under RuPay Commercial Fleet License. This card is property of the issuer and must be surrendered upon corporate request.
              </p>
              <div className="flex items-center justify-between text-slate-300 font-mono text-[10px] pt-1">
                <span>24/7 Fleet Toll Helpline: 1800-ZAGGLE</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  PIN & Chip Protected
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Helper Controls Underneath */}
      <div className="flex items-center gap-4 mt-3.5 text-xs text-slate-500">
        <button
          onClick={() => setIsFlipped(!isFlipped)}
          className="flex items-center gap-1.5 hover:text-slate-900 transition-colors font-semibold"
        >
          <RotateCcw className="w-3.5 h-3.5 text-rose-600 transition-transform duration-300 group-hover:rotate-180" />
          <span>Click to {isFlipped ? 'view Front Face' : 'flip & view CVV'}</span>
        </button>

        <span className="text-slate-300">•</span>

        <button
          onClick={() => toggleFreezeCard(card.id)}
          className={`flex items-center gap-1.5 font-semibold transition-colors ${
            isFrozen
              ? 'text-emerald-600 hover:text-emerald-700'
              : 'text-rose-600 hover:text-rose-700'
          }`}
        >
          {isFrozen ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
          <span>{isFrozen ? 'Unfreeze Card' : 'Instant Freeze'}</span>
        </button>
      </div>
    </div>
  );
};
