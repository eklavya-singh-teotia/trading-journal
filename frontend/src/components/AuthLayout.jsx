import React from "react";
import { Link } from "react-router-dom";
import { BarChart2, Search, Target } from "lucide-react";
import "./Auth.css";

/** Background faint watermark candlestick chart */
function BackgroundCandlestickChart() {
  return (
    <svg
      className="auth-bg-chart"
      viewBox="0 0 800 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="bgFade" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.04" />
          <stop offset="50%" stopColor="#94a3b8" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.22" />
        </linearGradient>
      </defs>

      <g stroke="url(#bgFade)" strokeWidth="1.5">
        <line x1="80" y1="360" x2="80" y2="440" />
        <rect x="74" y="380" width="12" height="40" rx="2" fill="url(#bgFade)" />

        <line x1="120" y1="340" x2="120" y2="410" />
        <rect x="114" y="350" width="12" height="35" rx="2" fill="url(#bgFade)" />

        <line x1="160" y1="310" x2="160" y2="390" />
        <rect x="154" y="320" width="12" height="50" rx="2" fill="url(#bgFade)" />

        <line x1="200" y1="290" x2="200" y2="360" />
        <rect x="194" y="310" width="12" height="30" rx="2" fill="url(#bgFade)" />

        <line x1="240" y1="260" x2="240" y2="340" />
        <rect x="234" y="270" width="12" height="50" rx="2" fill="url(#bgFade)" />

        <line x1="280" y1="240" x2="280" y2="310" />
        <rect x="274" y="250" width="12" height="35" rx="2" fill="url(#bgFade)" />

        <line x1="320" y1="210" x2="320" y2="290" />
        <rect x="314" y="220" width="12" height="55" rx="2" fill="url(#bgFade)" />

        <line x1="360" y1="200" x2="360" y2="270" />
        <rect x="354" y="215" width="12" height="35" rx="2" fill="url(#bgFade)" />

        <line x1="400" y1="170" x2="400" y2="250" />
        <rect x="394" y="180" width="12" height="50" rx="2" fill="url(#bgFade)" />

        <line x1="440" y1="150" x2="440" y2="230" />
        <rect x="434" y="160" width="12" height="40" rx="2" fill="url(#bgFade)" />

        <line x1="480" y1="120" x2="480" y2="200" />
        <rect x="474" y="130" width="12" height="55" rx="2" fill="url(#bgFade)" />

        <line x1="520" y1="110" x2="520" y2="180" />
        <rect x="514" y="125" width="12" height="35" rx="2" fill="url(#bgFade)" />

        <line x1="560" y1="80" x2="560" y2="160" />
        <rect x="554" y="90" width="12" height="50" rx="2" fill="url(#bgFade)" />

        <line x1="600" y1="60" x2="600" y2="140" />
        <rect x="594" y="70" width="12" height="45" rx="2" fill="url(#bgFade)" />

        <line x1="640" y1="40" x2="640" y2="120" />
        <rect x="634" y="50" width="12" height="50" rx="2" fill="url(#bgFade)" />

        <line x1="680" y1="20" x2="680" y2="100" />
        <rect x="674" y="30" width="12" height="45" rx="2" fill="url(#bgFade)" />

        <line x1="720" y1="10" x2="720" y2="80" />
        <rect x="714" y="20" width="12" height="40" rx="2" fill="url(#bgFade)" />
      </g>
    </svg>
  );
}

/** Bottom Left Notepad + Candlesticks Graphic */
function BottomNotepadIllustration() {
  return (
    <div className="auth-bottom-art">
      <svg
        className="auth-bottom-art-svg"
        viewBox="0 0 460 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="padShadow" x="-10%" y="-10%" width="130%" height="140%" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="16" stdDeviation="16" floodColor="#2563eb" floodOpacity="0.14" />
          </filter>

          <filter id="candleGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000000" floodOpacity="0.08" />
          </filter>

          <linearGradient id="groundGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e0ecfd" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#f3f8fe" stopOpacity="0.2" />
          </linearGradient>

          <linearGradient id="greenCandle" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>

          <linearGradient id="redCandle" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>

        {/* Soft 3D Ground/Base slope */}
        <ellipse cx="220" cy="190" rx="230" ry="25" fill="url(#groundGrad)" />

        {/* --- SPIRAL NOTEPAD --- */}
        <g transform="translate(42, 35) rotate(-3)" filter="url(#padShadow)">
          {/* Back Cover / Accent Spine */}
          <rect x="-3" y="-3" width="156" height="156" rx="14" fill="#2563eb" opacity="0.9" />

          {/* Main White Pad Sheet */}
          <rect x="0" y="0" width="150" height="150" rx="12" fill="#ffffff" />

          {/* Top border trim */}
          <path d="M0 12C0 5.37258 5.37258 0 12 0H138C144.627 0 150 5.37258 150 12V20H0V12Z" fill="#f8fafc" />

          {/* Spiral Ring Punch Holes & Metal Rings (6 loops) */}
          {[16, 38, 60, 82, 104, 126].map((x, i) => (
            <g key={i}>
              <circle cx={x} cy="10" r="2.5" fill="#cbd5e1" />
              <path
                d={`M${x - 2} 10 C${x - 3} -4, ${x + 5} -4, ${x + 4} 10`}
                stroke="#64748b"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          ))}

          {/* Check Item 1: Review Trades */}
          <g transform="translate(18, 44)">
            <path
              d="M2 7L6 11L14 3"
              stroke="#0ea5e9"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="20" y="9" fill="#334155" fontSize="10.5" fontWeight="600" fontFamily="system-ui, sans-serif">
              Review Trades
            </text>
          </g>

          {/* Check Item 2: Find Mistakes */}
          <g transform="translate(18, 76)">
            <path
              d="M2 7L6 11L14 3"
              stroke="#0ea5e9"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="20" y="9" fill="#334155" fontSize="10.5" fontWeight="600" fontFamily="system-ui, sans-serif">
              Find Mistakes
            </text>
          </g>

          {/* Check Item 3: Grow Consistently */}
          <g transform="translate(18, 108)">
            <path
              d="M2 7L6 11L14 3"
              stroke="#0ea5e9"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="20" y="9" fill="#334155" fontSize="10.5" fontWeight="600" fontFamily="system-ui, sans-serif">
              Grow Consistently
            </text>
          </g>
        </g>

        {/* --- RISING CANDLESTICKS (Right of Notepad) --- */}
        <g filter="url(#candleGlow)">
          {/* Candle 1 (Green) */}
          <g transform="translate(205, 145)">
            <line x1="5" y1="-8" x2="5" y2="34" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="0" y="0" width="10" height="24" rx="2" fill="url(#greenCandle)" />
          </g>

          {/* Candle 2 (Red) */}
          <g transform="translate(222, 138)">
            <line x1="5" y1="-6" x2="5" y2="30" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="0" y="4" width="10" height="18" rx="2" fill="url(#redCandle)" />
          </g>

          {/* Candle 3 (Red) */}
          <g transform="translate(239, 142)">
            <line x1="5" y1="-4" x2="5" y2="28" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="0" y="2" width="10" height="16" rx="2" fill="url(#redCandle)" />
          </g>

          {/* Candle 4 (Green, breakout up) */}
          <g transform="translate(256, 118)">
            <line x1="5" y1="-10" x2="5" y2="38" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="0" y="0" width="10" height="28" rx="2" fill="url(#greenCandle)" />
          </g>

          {/* Candle 5 (Red small) */}
          <g transform="translate(273, 115)">
            <line x1="5" y1="-5" x2="5" y2="25" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="0" y="3" width="10" height="14" rx="2" fill="url(#redCandle)" />
          </g>

          {/* Candle 6 (Green continuation) */}
          <g transform="translate(290, 94)">
            <line x1="5" y1="-10" x2="5" y2="36" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="0" y="0" width="10" height="26" rx="2" fill="url(#greenCandle)" />
          </g>

          {/* Candle 7 (Green higher high) */}
          <g transform="translate(307, 76)">
            <line x1="5" y1="-8" x2="5" y2="38" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="0" y="0" width="10" height="30" rx="2" fill="url(#greenCandle)" />
          </g>

          {/* Candle 8 (Green top spike) */}
          <g transform="translate(324, 52)">
            <line x1="5" y1="-12" x2="5" y2="40" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="0" y="0" width="10" height="32" rx="2" fill="url(#greenCandle)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export default function AuthLayout({ children }) {
  return (
    <div className="auth-container">
      {/* Background ascending watermark candlesticks */}
      <BackgroundCandlestickChart />

      {/* Subtle floor slope */}
      <div className="auth-ground-slope" />

      {/* Left Column */}
      <div className="auth-left-pane">
        {/* Top Logo using public/logo.png */}
        <Link to="/" className="auth-brand">
          <img src="/logo.png" alt="Tradr" className="auth-brand-logo" />
          <span className="auth-brand-name">Tradr</span>
        </Link>

        {/* Hero Content */}
        <div className="auth-hero-section">
          {/* Pill Badge */}
          <div className="auth-pill-badge">
            <span className="auth-pill-dot" />
            <span>Your Trading Journal</span>
          </div>

          {/* Headline */}
          <h1 className="auth-hero-heading">
            Track. Analyse.
            <br />
            <span className="auth-improve-word">
              Improve.
              <svg
                className="auth-swoosh-underline"
                viewBox="0 0 170 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3 10C45 2.5 125 2.5 167 9"
                  stroke="#2563eb"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="auth-hero-desc">
            A simple trading journal to review your trades,
            <br />
            find mistakes and become a better trader.
          </p>

          {/* Feature Badges with Squircles */}
          <div className="auth-feature-strip">
            <div className="auth-feature-box">
              <div className="auth-feature-squircle">
                <BarChart2 size={19} strokeWidth={2.4} />
              </div>
              <div className="auth-feature-title">
                Track Your<br />Trades
              </div>
            </div>

            <div className="auth-feature-box">
              <div className="auth-feature-squircle">
                <Search size={19} strokeWidth={2.4} />
              </div>
              <div className="auth-feature-title">
                Analyse<br />Performance
              </div>
            </div>

            <div className="auth-feature-box">
              <div className="auth-feature-squircle">
                <Target size={19} strokeWidth={2.4} />
              </div>
              <div className="auth-feature-title">
                Improve<br />Your Strategy
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-left Illustration */}
        <div className="auth-bottom-art">
          <img src="/trade.png" alt="Trading Journal" className="auth-bottom-art-img" />
        </div>
      </div>

      {/* Right Form Card */}
      <div className="auth-right-pane">
        {children}
      </div>
    </div>
  );
}
