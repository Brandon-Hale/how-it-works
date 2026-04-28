import s from './HandshakeAnimation.module.css';

/**
 * Hero visual for the HTTPS handshake article.
 * Concentric rings (rotating at different speeds), a central padlock with a
 * gentle pulse, and two packets traveling between a client and server icon.
 * Self-contained, CSS-only animation. No JS required.
 */
export default function HandshakeAnimation() {
  return (
    <div className={s.wrap}>
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <defs>
          <radialGradient id="hs-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e8b04a" stopOpacity=".6" />
            <stop offset="100%" stopColor="#e8b04a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* concentric rings around centre */}
        <g className={s.ringA} fill="none" stroke="rgba(232,176,74,.35)">
          <circle cx="300" cy="300" r="260" strokeWidth=".5" strokeDasharray="2 8" />
        </g>
        <g className={s.ringB} fill="none" stroke="rgba(232,176,74,.5)">
          <circle cx="300" cy="300" r="210" strokeWidth=".75" />
        </g>
        <g className={s.ringC} fill="none" stroke="rgba(232,176,74,.7)">
          <circle cx="300" cy="300" r="160" strokeWidth="1" />
        </g>

        {/* central glow + padlock */}
        <g className={s.lockGlow}>
          <circle cx="300" cy="300" r="100" fill="url(#hs-glow)" />
        </g>
        <g stroke="rgba(243,238,228,.92)" strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M275 305 v25 a25 25 0 0 0 50 0 v-25" />
          <rect x="262" y="305" width="76" height="56" rx="6" fill="rgba(14,16,20,.78)" />
          <circle cx="300" cy="330" r="4" fill="rgba(243,238,228,.92)" />
          <line x1="300" y1="334" x2="300" y2="346" />
        </g>

        {/* browser ↔ server lane */}
        <line
          x1="120"
          y1="500"
          x2="480"
          y2="500"
          stroke="rgba(243,238,228,.18)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* browser icon (left) */}
        <g transform="translate(110, 480)">
          <rect
            x="-26"
            y="-22"
            width="52"
            height="40"
            rx="6"
            fill="rgba(14,16,20,.85)"
            stroke="rgba(122,184,255,.6)"
            strokeWidth="1"
          />
          <g
            stroke="#7ab8ff"
            strokeWidth="1.4"
            fill="none"
            strokeLinecap="round"
            transform="translate(0, -1)"
          >
            <rect x="-12" y="-10" width="24" height="16" rx="1.5" />
            <line x1="-12" y1="2" x2="12" y2="2" />
          </g>
          <text
            x="0"
            y="34"
            textAnchor="middle"
            fontFamily="JetBrains Mono"
            fontSize="9"
            fill="#7ab8ff"
            letterSpacing="2"
          >
            BROWSER
          </text>
        </g>

        {/* server icon (right) */}
        <g transform="translate(490, 480)">
          <rect
            x="-26"
            y="-22"
            width="52"
            height="40"
            rx="6"
            fill="rgba(14,16,20,.85)"
            stroke="rgba(232,176,74,.6)"
            strokeWidth="1"
          />
          <g
            stroke="#e8b04a"
            strokeWidth="1.4"
            fill="none"
            transform="translate(0, -1)"
          >
            <rect x="-12" y="-10" width="24" height="7" rx="1" />
            <rect x="-12" y="0" width="24" height="7" rx="1" />
            <circle cx="-7" cy="-6.5" r=".9" fill="#e8b04a" />
            <circle cx="-7" cy="3.5" r=".9" fill="#e8b04a" />
          </g>
          <text
            x="0"
            y="34"
            textAnchor="middle"
            fontFamily="JetBrains Mono"
            fontSize="9"
            fill="#e8b04a"
            letterSpacing="2"
          >
            SERVER
          </text>
        </g>

        {/* travelling packets */}
        <g transform="translate(140, 500)">
          <g className={s.packetClient}>
            <circle cx="0" cy="0" r="6" fill="rgba(122,184,255,.95)" />
            <circle cx="0" cy="0" r="12" fill="rgba(122,184,255,.18)" />
          </g>
        </g>
        <g transform="translate(140, 500)">
          <g className={s.packetServer}>
            <circle cx="0" cy="0" r="6" fill="rgba(232,176,74,.95)" />
            <circle cx="0" cy="0" r="12" fill="rgba(232,176,74,.2)" />
          </g>
        </g>
      </svg>
    </div>
  );
}
