import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Truck, Fuel, Zap, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

function GoogleAccountPicker({ accounts, onSelect, onClose }) {
  const [signingIn, setSigningIn] = useState(false);
  const [selected, setSelected] = useState(null);
  const [isCustom, setIsCustom] = useState(false);
  const [customEmail, setCustomEmail] = useState('');
  const [customName, setCustomName] = useState('');

  const handleSelect = async (acc) => {
    setSelected(acc);
    setSigningIn(true);
    await new Promise(r => setTimeout(r, 1100));
    onSelect(acc);
  };

  const handleCustomSubmit = async (e) => {
    e.preventDefault();
    if (!customEmail) return;
    const name = customName || customEmail.split('@')[0];
    const acc = {
      id: 'usr_' + Date.now(),
      email: customEmail,
      name: name,
      avatar: name.substring(0, 2).toUpperCase(),
      role: 'Fleet Executive',
      company: 'Indo Logistics Pvt. Ltd.',
      isFirebase: true,
      provider: 'google.com',
    };
    setSelected(acc);
    setSigningIn(true);
    await new Promise(r => setTimeout(r, 1100));
    onSelect(acc);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(5px)' }}>
      <div className="bg-white rounded-2xl shadow-2xl w-[430px] max-w-[95vw] overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
        {/* Google header */}
        <div className="px-8 pt-7 pb-4 text-center">
          <svg width="75" height="24" viewBox="0 0 75 24" className="mx-auto mb-3">
            <path d="M7.92 9.8v2.88h4.77c-.2 1.24-.94 2.29-2 2.99l3.23 2.51C15.87 16.27 17 13.56 17 10.4c0-.67-.06-1.32-.17-1.94L7.92 9.8z" fill="#4285F4"/>
            <path d="M1.06 6.16C.39 7.49 0 8.99 0 10.59c0 1.59.4 3.1 1.06 4.42L4.27 12.5a5.86 5.86 0 0 1 0-3.82L1.06 6.16z" fill="#FBBC05"/>
            <path d="M8.08 2.94c1.23 0 2.34.42 3.21 1.25l2.42-2.42A8.08 8.08 0 0 0 8.08.94C4.93.94 2.22 2.8.83 5.5L4.04 8.1C4.74 5.87 6.24 4.26 8.08 2.94z" fill="#EA4335"/>
            <path d="M8.08 18.2c2.66 0 4.89-.88 6.52-2.38l-3.23-2.51c-.9.6-2.05.96-3.29.96-2.53 0-4.68-1.7-5.44-4.01L1.4 12.77C2.65 15.87 5.12 18.2 8.08 18.2z" fill="#34A853"/>
            <text x="22" y="16" fontFamily="Product Sans,Arial,sans-serif" fontSize="16" fill="#5f6368" fontWeight="400">oogle</text>
          </svg>
          <h2 className="text-xl font-bold text-slate-800 mb-1">Sign in with Google</h2>
          <p className="text-xs text-slate-500">Choose an account to continue to <span className="font-semibold text-rose-600">Zaggle Fleet</span></p>
        </div>

        {isCustom ? (
          /* Custom Google Account Form */
          <form onSubmit={handleCustomSubmit} className="px-8 pb-4 space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Google Email Address</label>
              <input
                type="email"
                required
                autoFocus
                value={customEmail}
                onChange={(e) => setCustomEmail(e.target.value)}
                placeholder="your.name@gmail.com"
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name (Optional)</label>
              <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="Your Name"
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setIsCustom(false)}
                className="text-xs text-slate-500 hover:text-slate-800 font-medium"
              >
                &larr; Back to accounts
              </button>
              <button
                type="submit"
                disabled={signingIn}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-sm transition-colors flex items-center gap-2"
              >
                {signingIn ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"/>
                    <span>Verifying...</span>
                  </>
                ) : (
                  <span>Sign In</span>
                )}
              </button>
            </div>
          </form>
        ) : (
          /* Account List */
          <div className="px-5 pb-2 space-y-1.5">
            {accounts.map((acc) => (
              <button
                key={acc.id}
                onClick={() => handleSelect(acc)}
                disabled={signingIn}
                className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all text-left group disabled:opacity-50"
              >
                <div className="w-9 h-9 rounded-full bg-rose-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-sm">
                  {acc.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-slate-800 group-hover:text-rose-600 transition-colors truncate">{acc.name}</div>
                  <div className="text-[11px] text-slate-500 truncate">{acc.email}</div>
                  <div className="text-[10px] text-slate-400 font-medium">{acc.company}</div>
                </div>
                {signingIn && selected?.id === acc.id ? (
                  <div className="w-5 h-5 border-2 border-rose-600 border-t-transparent rounded-full animate-spin"/>
                ) : (
                  <svg className="w-4 h-4 text-slate-300 group-hover:text-slate-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                  </svg>
                )}
              </button>
            ))}

            {/* Use Another Account Button */}
            <button
              onClick={() => setIsCustom(true)}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl hover:bg-slate-50 text-slate-600 hover:text-slate-900 text-xs font-medium border border-dashed border-slate-200 hover:border-slate-300 transition-all mt-1"
            >
              <div className="w-9 h-9 rounded-full border border-slate-300 flex items-center justify-center text-slate-400 text-base">
                +
              </div>
              <span>Use another Google account</span>
            </button>
          </div>
        )}

        {/* Divider */}
        <div className="mx-6 border-t border-slate-100 my-2"/>

        {/* Cancel button */}
        <div className="px-6 pb-4 flex justify-end">
          <button
            onClick={onClose}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
          >
            Cancel
          </button>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-8 py-2.5 text-center border-t border-slate-100">
          <p className="text-[10.5px] text-slate-400">
            Google will share your credentials securely with Zaggle Enterprise Gateway
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  const { signInWithGoogle, signInWithDemoAccount, authError, setAuthError, DEMO_ACCOUNTS } = useAuth();
  const [showPicker, setShowPicker] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [isSigningIn, setIsSigningIn] = useState(false);

  const features = [
    { icon: Truck, title: 'Smart Fleet Cards', desc: 'Prepaid & credit cards with dynamic fuel spend controls' },
    { icon: Fuel, title: 'Direct Fuel Tie-Ups', desc: '1.8% instant rebates with HPCL, IOCL & BPCL pumps' },
    { icon: Zap, title: 'Automated FASTag', desc: 'Live NHAI toll reconciliation & pool wallet auto-reload' },
    { icon: ShieldCheck, title: 'Spend Governance', desc: 'Geo-fencing, MCC locks & real-time automated GST filing' },
  ];

  const handleGoogleSignIn = async () => {
    setIsSigningIn(true);
    setAuthError(null);
    try {
      const res = await signInWithGoogle();
      if (res && res.fallbackToPicker) {
        setShowPicker(true);
      }
    } catch (err) {
      console.warn('Google sign in error:', err);
      setShowPicker(true);
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleManualSignIn = (e) => {
    e.preventDefault();
    if (emailInput) {
      signInWithDemoAccount({
        id: 'usr_manual',
        email: emailInput,
        name: emailInput.split('@')[0],
        avatar: emailInput.substring(0, 2).toUpperCase(),
        role: 'Fleet Manager',
        company: 'Indo Logistics Pvt. Ltd.',
      });
    } else {
      setShowPicker(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex overflow-hidden relative font-sans">
      {/* Subtle Red Gradient Background Glows */}
      <div className="absolute top-[-150px] right-[-150px] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-red-100 to-rose-100 blur-3xl opacity-60 pointer-events-none"/>
      <div className="absolute bottom-[-150px] left-[-150px] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-red-50 to-orange-100 blur-3xl opacity-70 pointer-events-none"/>

      {/* LEFT PANEL — Striking Zaggle Red Gradient Hero Branding */}
      <div className="hidden lg:flex flex-col flex-1 p-14 relative z-10 bg-gradient-to-br from-red-600 via-rose-600 to-red-800 text-white shadow-2xl justify-between">
        {/* Subtle decorative circles on the red panel */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-black/10 blur-2xl pointer-events-none" />

        {/* Top Logo */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center shadow-xl">
            <span className="text-red-600 text-2xl font-black tracking-tighter">Z</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-white font-black text-xl tracking-tight">ZAGGLE</span>
              <span className="text-white/90 font-bold text-xl tracking-tight">FLEET</span>
              <span className="ml-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/20 border border-white/30 text-white uppercase tracking-wider">
                Enterprise
              </span>
            </div>
            <p className="text-xs text-red-100/90 tracking-wide font-medium">Smart Fleet Spend Management</p>
          </div>
        </div>

        {/* Headline & Value Proposition */}
        <div className="max-w-xl my-auto py-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-white text-xs font-semibold mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Empowering 8,000+ Indian Logistics Leaders
          </div>

          <h1 className="text-4xl xl:text-5xl font-extrabold text-white leading-tight mb-5 tracking-tight">
            Control Fleet Spends.<br/>
            Eliminate Pilferage.<br/>
            <span className="text-rose-200">
              Maximize Fleet Margins.
            </span>
          </h1>

          <p className="text-rose-100 text-sm sm:text-base leading-relaxed mb-10 max-w-lg font-normal">
            Zaggle Fleet unites smart corporate cards, automated FASTag toll recharges, driver batta claims, and GST input tax credit recovery into one unified platform.
          </p>

          {/* Feature Grid */}
          <div className="grid grid-cols-2 gap-3.5">
            {features.map((f, i) => {
              const IconComp = f.icon;
              return (
                <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md shadow-sm hover:bg-white/15 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                    <IconComp className="w-4 h-4 text-white" strokeWidth={1.75} />
                  </div>
                  <div>
                    <div className="text-white text-xs font-semibold mb-0.5">{f.title}</div>
                    <div className="text-rose-100 text-[11px] leading-snug">{f.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/20 relative z-10">
          {[
            ['₹2,400 Cr+', 'Annual Fleet Spend'],
            ['15,00,000+', 'Active Cards Issued'],
            ['99.98%', 'NHAI Toll Uptime']
          ].map(([val, lab]) => (
            <div key={lab}>
              <div className="text-white font-bold text-2xl tracking-tight">{val}</div>
              <div className="text-red-100 text-xs mt-0.5 font-medium">{lab}</div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT PANEL — Clean White & Red Login Form */}
      <div className="flex flex-col justify-center items-center w-full lg:w-[500px] xl:w-[540px] px-6 sm:px-12 py-12 relative z-10">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center shadow-lg shadow-red-500/30">
              <span className="text-white text-xl font-black">Z</span>
            </div>
            <div>
              <span className="text-slate-900 font-bold text-lg">Zaggle <span className="text-red-600">Fleet</span></span>
              <p className="text-[11px] text-slate-500 font-medium">Enterprise Management</p>
            </div>
          </div>

          {/* Login Card */}
          <div className="bg-white border border-red-100 rounded-2xl p-8 sm:p-9 shadow-xl shadow-red-500/5 relative">
            {/* Top Red Gradient Accent Strip */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 via-rose-600 to-red-500 rounded-t-2xl" />

            <div className="mb-6">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-1.5">Welcome Back</h2>
              <p className="text-slate-500 text-xs">Sign in to your Zaggle Fleet corporate account</p>
            </div>

            {/* Google Sign-In Button */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isSigningIn}
              className="w-full flex items-center justify-center gap-3 bg-white hover:bg-red-50/40 text-slate-700 font-semibold text-xs py-3.5 px-4 rounded-xl border border-slate-200 hover:border-red-300 transition-all shadow-sm hover:shadow-md active:scale-95 group mb-3 disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {isSigningIn ? (
                <>
                  <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
                  <span className="text-red-700 font-semibold">Connecting to Google...</span>
                </>
              ) : (
                <>
                  <GoogleIcon />
                  <span className="group-hover:text-red-700 transition-colors">Continue with Google</span>
                </>
              )}
            </button>

            {/* Quick Demo Picker Trigger */}
            <div className="text-center mb-4">
              <button
                type="button"
                onClick={() => setShowPicker(true)}
                className="text-[11px] text-slate-500 hover:text-red-600 font-medium transition-colors inline-flex items-center gap-1"
              >
                <span>Or select from demo profiles</span>
                <span>&rarr;</span>
              </button>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex-1 h-px bg-slate-200"/>
              <span className="text-slate-400 text-[11px] uppercase tracking-widest font-semibold">or corporate email</span>
              <div className="flex-1 h-px bg-slate-200"/>
            </div>

            {/* Email + Password Form */}
            <form onSubmit={handleManualSignIn} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Corporate Email</label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="admin@indologistics.com"
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/10 focus:bg-white transition-all font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-slate-700">Password</label>
                  <button type="button" className="text-[11px] font-semibold text-red-600 hover:text-red-700 transition-colors">
                    Forgot password?
                  </button>
                </div>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/10 focus:bg-white transition-all font-medium"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input type="checkbox" defaultChecked className="w-3.5 h-3.5 text-red-600 rounded border-slate-300 focus:ring-red-500" />
                  <span className="text-xs text-slate-600 font-medium">Keep me signed in</span>
                </label>
              </div>

              {/* Red Gradient Sign In Button */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs shadow-lg shadow-red-500/30 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <span>Sign In to Dashboard</span>
                <span>&rarr;</span>
              </button>
            </form>

            {/* SSO Link */}
            <div className="mt-5 pt-4 border-t border-slate-100 text-center">
              <p className="text-xs text-slate-500">
                Company uses Single Sign-On?{' '}
                <button
                  type="button"
                  onClick={() => setShowPicker(true)}
                  className="text-red-600 hover:text-red-700 font-bold transition-colors"
                >
                  Log in with SAML / Okta
                </button>
              </p>
            </div>
          </div>

          {/* Security & Compliance Badges */}
          <div className="flex items-center justify-center gap-6 mt-6">
            {['RBI Authorized PPI', 'PCI DSS 3.2.1', 'ISO 27001 Certified'].map(badge => (
              <div key={badge} className="flex items-center gap-1.5 text-slate-500">
                <svg className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <span className="text-[11px] font-semibold text-slate-600">{badge}</span>
              </div>
            ))}
          </div>

          {/* Footer Terms */}
          <p className="text-center text-[11px] text-slate-400 mt-4 leading-relaxed">
            By signing in, you agree to Zaggle's{' '}
            <span className="text-slate-600 underline cursor-pointer hover:text-red-600">Enterprise Agreement</span>
            {' '}and{' '}
            <span className="text-slate-600 underline cursor-pointer hover:text-red-600">Privacy Notice</span>
          </p>
        </div>
      </div>

      {/* Google Account Picker Modal */}
      {showPicker && (
        <GoogleAccountPicker
          accounts={DEMO_ACCOUNTS}
          onSelect={(acc) => {
            setShowPicker(false);
            signInWithDemoAccount(acc);
          }}
          onClose={() => setShowPicker(false)}
        />
      )}
    </div>
  );
}
