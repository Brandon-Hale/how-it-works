import s from './PublicKeyAnimation.module.css';

/** Hero visual for the public-key article. Two paired keys with rotating rings. */
export default function PublicKeyAnimation() {
  return (
    <div className={s.wrap}>
      <svg viewBox="0 0 600 500">
        <defs>
          <radialGradient id="pk-g1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e8b04a" stopOpacity=".5" />
            <stop offset="100%" stopColor="#e8b04a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="pk-g2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7ab8ff" stopOpacity=".5" />
            <stop offset="100%" stopColor="#7ab8ff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g transform="translate(170,260)">
          <circle cx="0" cy="0" r="120" fill="url(#pk-g1)" />
          <g className={s.ringA} stroke="rgba(232,176,74,.4)" fill="none">
            <circle cx="0" cy="0" r="100" strokeWidth=".5" strokeDasharray="2 6" />
          </g>
          <g className={s.ringB} stroke="rgba(232,176,74,.6)" fill="none">
            <circle cx="0" cy="0" r="76" strokeWidth=".75" />
          </g>
          <g className={s.ringC} stroke="rgba(232,176,74,.8)" fill="none">
            <circle cx="0" cy="0" r="52" strokeWidth="1" />
          </g>
          <g stroke="#e8b04a" fill="none" strokeWidth="2" strokeLinecap="round">
            <circle cx="-12" cy="0" r="14" />
            <line x1="0" y1="0" x2="32" y2="0" />
            <line x1="22" y1="0" x2="22" y2="8" />
            <line x1="30" y1="0" x2="30" y2="6" />
          </g>
          <text x="0" y="160" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill="#e8b04a" letterSpacing="2">PUBLIC&#160;KEY</text>
          <text x="0" y="180" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="rgba(243,238,228,.5)">share with anyone</text>
        </g>

        <g transform="translate(430,260)">
          <circle cx="0" cy="0" r="120" fill="url(#pk-g2)" />
          <g className={s.ringB} stroke="rgba(122,184,255,.4)" fill="none">
            <circle cx="0" cy="0" r="100" strokeWidth=".5" strokeDasharray="2 6" />
          </g>
          <g className={s.ringA} stroke="rgba(122,184,255,.6)" fill="none">
            <circle cx="0" cy="0" r="76" strokeWidth=".75" />
          </g>
          <g className={s.ringC} stroke="rgba(122,184,255,.8)" fill="none">
            <circle cx="0" cy="0" r="52" strokeWidth="1" />
          </g>
          <g stroke="#7ab8ff" fill="none" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="0" r="14" />
            <line x1="0" y1="0" x2="-32" y2="0" />
            <line x1="-22" y1="0" x2="-22" y2="8" />
            <line x1="-30" y1="0" x2="-30" y2="6" />
          </g>
          <text x="0" y="160" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill="#7ab8ff" letterSpacing="2">PRIVATE&#160;KEY</text>
          <text x="0" y="180" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="rgba(243,238,228,.5)">never leaves the machine</text>
        </g>

        <line x1="290" y1="260" x2="310" y2="260" stroke="rgba(243,238,228,.3)" strokeDasharray="2 4" />
        <text x="300" y="240" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="rgba(243,238,228,.4)" letterSpacing="2">PAIRED</text>
      </svg>
    </div>
  );
}
