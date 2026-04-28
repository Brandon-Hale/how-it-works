'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useScrolly } from '@/lib/useScrolly';
import ArticleHero from '@/components/ArticleHero';
import ArticleTLDR from '@/components/ArticleTLDR';
import HandshakeAnimation from '@/components/animations/HandshakeAnimation';
import s from './page.module.css';

// ─── Per-page config ─────────────────────────────────────────────────────────

const HERO = {
  eyebrow: '№ 01 · A scroll-driven explainer · ~7 min read',
  title: 'How a <em>padlock</em> appears in your <span class="blue">browser.</span>',
  deck:
    'Every HTTPS page starts with a tiny ritual you never see. Two strangers, a few random numbers, and a padlock, all in about 80 milliseconds. Each chapter starts in plain English, then digs deeper if you want.',
  byline: [
    { value: '3', label: '· chapters' },
    { value: '2', label: '· round trips' },
    { value: '0', label: '· math required' },
  ],
  badge: 'Preview · <b>handshake</b>',
};

const TLDR = {
  label: 'TL;DR · the whole story',
  heading: 'Five steps. Two strangers. One <em>padlock.</em>',
  points: [
    {
      text:
        'Your browser opens a connection and says hi. It tells the server what kinds of locks it knows how to make.',
    },
    {
      text:
        'The server says hi back. It picks a lock from the list and hands over an <em>ID card</em> proving it is who it says it is.',
    },
    {
      text:
        'Both sides do a clever maths trick that lets them agree on a shared <em>password</em> without ever actually sending it.',
    },
    {
      text:
        'Each side sends a quick checksum to confirm they got the same password. If the checksums match, the channel is sealed.',
    },
    {
      text:
        'From now on, every byte is locked with that password. The browser draws the <em>padlock.</em>',
    },
  ],
  foot: 'Total time: about 80 milliseconds. Read on for what each step actually does.',
};

type DemoEvent = {
  t: number;
  side: 'c' | 's';
  txt: string;
  note?: string;
};

const DEMO_SCRIPT: DemoEvent[] = [
  { t: 0,   side: 'c', txt: 'TCP SYN', note: 'opening connection' },
  { t: 8,   side: 's', txt: 'TCP SYN/ACK' },
  { t: 16,  side: 'c', txt: 'TCP ACK', note: 'connection open' },
  { t: 24,  side: 'c', txt: 'ClientHello', note: 'random=0xA47F…  +key_share  +ciphers' },
  { t: 48,  side: 's', txt: 'ServerHello', note: 'random=0x7B11…  +key_share  +AES_128_GCM' },
  { t: 50,  side: 's', txt: 'Certificate', note: 'CN=bank.example, signed by DigiCert' },
  { t: 52,  side: 's', txt: 'CertificateVerify', note: 'RSA-PSS signature over transcript' },
  { t: 54,  side: 's', txt: 'Finished', note: 'verify_data = HMAC(S, transcript)' },
  { t: 62,  side: 'c', txt: '(derives shared S)', note: 'B^a mod p  →  S = 0x9c3a…' },
  { t: 64,  side: 'c', txt: 'Finished', note: 'verify_data matches  ✓' },
  { t: 72,  side: 'c', txt: 'GET /account', note: 'encrypted with AES-128-GCM' },
  { t: 88,  side: 's', txt: '200 OK', note: '<html>… (encrypted)' },
];

export default function HttpsHandshakePage() {
  // ── Scrolly 1 (Hello) ─────────────────────────────────────────────────────
  const scrolly1Ref = useRef<HTMLElement>(null);
  const dots1Ref = useRef<HTMLDivElement>(null);
  const pkt1Ref = useRef<SVGGElement>(null);
  const pkt2Ref = useRef<SVGGElement>(null);
  const detail1Ref = useRef<HTMLDivElement>(null);
  const detail2Ref = useRef<HTMLDivElement>(null);
  const [step1, setStep1] = useState(0);
  const [clock1, setClock1] = useState('t = 0 ms');

  const onStep1 = useCallback((step: number) => {
    setStep1(step);
    const pkt1 = pkt1Ref.current;
    const pkt2 = pkt2Ref.current;
    const det1 = detail1Ref.current;
    const det2 = detail2Ref.current;
    if (!pkt1 || !pkt2 || !det1 || !det2) return;

    pkt1.style.transition = 'transform 1.2s cubic-bezier(.55,.08,.3,1), opacity .4s';
    pkt2.style.transition = 'transform 1.2s cubic-bezier(.55,.08,.3,1), opacity .4s';

    if (step === 0) {
      pkt1.setAttribute('transform', 'translate(780, 350)');
      pkt1.style.opacity = '1';
      det1.style.opacity = '1';
      pkt2.style.opacity = '0';
      det2.style.opacity = '0';
      setClock1('t ≈ 20 ms');
    } else if (step === 1) {
      pkt1.style.opacity = '0';
      pkt2.setAttribute('transform', 'translate(220, 350)');
      pkt2.style.opacity = '1';
      det1.style.opacity = '0';
      det2.style.opacity = '1';
      setClock1('t ≈ 40 ms');
    } else if (step === 2) {
      pkt1.style.opacity = '0';
      pkt2.style.opacity = '.4';
      det1.style.opacity = '0';
      det2.style.opacity = '0';
      setClock1('t ≈ 40 ms · round 1 done');
    }
  }, []);
  useScrolly(scrolly1Ref, 3, onStep1, dots1Ref);

  // ── Scrolly 2 (Diffie-Hellman) ────────────────────────────────────────────
  const scrolly2Ref = useRef<HTMLElement>(null);
  const dots2Ref = useRef<HTMLDivElement>(null);
  const dhRefs = {
    'priv-c': useRef<SVGGElement>(null),
    'priv-s': useRef<SVGGElement>(null),
    'pub-c':  useRef<SVGGElement>(null),
    'pub-s':  useRef<SVGGElement>(null),
    'send-c': useRef<SVGGElement>(null),
    'send-s': useRef<SVGGElement>(null),
    'mix-c':  useRef<SVGGElement>(null),
    'mix-s':  useRef<SVGGElement>(null),
    'key':    useRef<SVGGElement>(null),
    'eve':    useRef<SVGGElement>(null),
  } as const;
  type DhKey = keyof typeof dhRefs;
  const [step2, setStep2] = useState(0);

  const onStep2 = useCallback((step: number) => {
    setStep2(step);
    const visMaps: Record<number, Partial<Record<DhKey, true>>> = {
      0: { 'priv-c': true, 'priv-s': true, 'pub-c': true, 'pub-s': true },
      1: { 'priv-c': true, 'priv-s': true, 'pub-c': true, 'pub-s': true, 'send-c': true, 'send-s': true },
      2: { 'priv-c': true, 'priv-s': true, 'pub-c': true, 'pub-s': true, 'send-c': true, 'send-s': true, 'mix-c': true, 'mix-s': true, 'key': true },
      3: { 'priv-c': true, 'priv-s': true, 'pub-c': true, 'pub-s': true, 'send-c': true, 'send-s': true, 'mix-c': true, 'mix-s': true, 'key': true, 'eve': true },
    };
    const map = visMaps[step] ?? {};
    (Object.keys(dhRefs) as DhKey[]).forEach((k) => {
      const el = dhRefs[k].current;
      if (!el) return;
      el.style.transition = 'opacity .7s ease';
      el.style.opacity = map[k] ? '1' : '0';
    });
  }, []);
  useScrolly(scrolly2Ref, 4, onStep2, dots2Ref);

  // ── Scrolly 3 (Finished + Padlock) ────────────────────────────────────────
  const scrolly3Ref = useRef<HTMLElement>(null);
  const dots3Ref = useRef<HTMLDivElement>(null);
  const finishedCRef = useRef<HTMLDivElement>(null);
  const finishedSRef = useRef<HTMLDivElement>(null);
  const lockRef = useRef<HTMLDivElement>(null);
  const stage3Ref = useRef<HTMLDivElement>(null);
  const streamIdRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [step3, setStep3] = useState(0);

  const startStream = useCallback(() => {
    if (streamIdRef.current) return;
    const stage = stage3Ref.current;
    if (!stage) return;
    const emit = (side: 'c' | 's') => {
      const dot = document.createElement('div');
      const isClient = side === 'c';
      dot.style.cssText = `position:absolute;top:50%;${isClient ? 'left:18%' : 'right:18%'};
        width:10px;height:10px;border-radius:2px;
        background:${isClient ? 'rgba(122,184,255,.9)' : 'rgba(232,176,74,.9)'};
        box-shadow:0 0 12px ${isClient ? 'rgba(122,184,255,.6)' : 'rgba(232,176,74,.6)'};
        transition:left 1.4s linear, right 1.4s linear, opacity .3s;
        opacity:0;pointer-events:none;`;
      stage.appendChild(dot);
      requestAnimationFrame(() => {
        dot.style.opacity = '.9';
        if (isClient) dot.style.left = '78%'; else dot.style.right = '78%';
      });
      setTimeout(() => { dot.style.opacity = '0'; }, 1300);
      setTimeout(() => dot.remove(), 1800);
    };
    streamIdRef.current = setInterval(() => emit(Math.random() > 0.5 ? 'c' : 's'), 360);
  }, []);

  const stopStream = useCallback(() => {
    if (streamIdRef.current) {
      clearInterval(streamIdRef.current);
      streamIdRef.current = null;
    }
  }, []);

  useEffect(() => () => stopStream(), [stopStream]);

  const onStep3 = useCallback((step: number) => {
    setStep3(step);
    const fc = finishedCRef.current;
    const fs = finishedSRef.current;
    const lock = lockRef.current;
    if (!fc || !fs || !lock) return;

    if (step === 0) {
      fc.style.opacity = '1';
      fs.style.opacity = '1';
      lock.style.transform = 'translate(-50%,-50%) scale(0)';
      lock.style.opacity = '1';
      stopStream();
    } else if (step === 1) {
      fc.style.opacity = '0';
      fs.style.opacity = '0';
      lock.style.transform = 'translate(-50%,-50%) scale(1)';
      lock.style.opacity = '1';
      stopStream();
    } else if (step === 2) {
      fc.style.opacity = '0';
      fs.style.opacity = '0';
      lock.style.transform = 'translate(-50%,-50%) scale(.65)';
      lock.style.opacity = '.35';
      startStream();
    }
  }, [startStream, stopStream]);
  useScrolly(scrolly3Ref, 3, onStep3, dots3Ref);

  // ── Live demo ─────────────────────────────────────────────────────────────
  const [demoLog, setDemoLog] = useState<Array<DemoEvent & { id: number; visible: boolean; final?: boolean }>>([]);
  const [demoClock, setDemoClock] = useState('··· ms');
  const [running, setRunning] = useState(false);
  const demoTimersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  const clearDemo = useCallback(() => {
    demoTimersRef.current.forEach(clearTimeout);
    demoTimersRef.current = [];
    setDemoLog([]);
    setDemoClock('··· ms');
    setRunning(false);
  }, []);

  const runDemo = useCallback(() => {
    clearDemo();
    setRunning(true);
    DEMO_SCRIPT.forEach((ev, i) => {
      const t = setTimeout(() => {
        setDemoLog((prev) => [...prev, { ...ev, id: i, visible: false }]);
        setDemoClock(`${ev.t} ms`);
        // Trigger animation in next frame
        requestAnimationFrame(() => {
          setDemoLog((prev) => prev.map((e) => (e.id === i ? { ...e, visible: true } : e)));
        });
      }, ev.t * 18);
      demoTimersRef.current.push(t);
    });
    const finalT = setTimeout(() => {
      setDemoLog((prev) => [
        ...prev,
        { id: -1, t: 0, side: 'c', txt: '🔒 secure channel established · padlock visible', visible: true, final: true },
      ]);
      setRunning(false);
    }, DEMO_SCRIPT[DEMO_SCRIPT.length - 1].t * 18 + 200);
    demoTimersRef.current.push(finalT);
  }, [clearDemo]);

  useEffect(() => () => demoTimersRef.current.forEach(clearTimeout), []);

  return (
    <>
      <ArticleHero {...HERO} animation={<HandshakeAnimation />} />
      <ArticleTLDR {...TLDR} />

      {/* CHAPTER 01 · HELLO */}
      <section className={s.chapter}>
        <div className={s.chNum}>Chapter 01 · The introduction</div>
        <h2>They <em>say hi.</em></h2>
        <div className={s.tldr}>
          <div className={s.tldrLbl}>In a sentence</div>
          <div className={s.tldrSaid}>“Hello, here’s who I am, here’s what I can do, and here’s a number I just made up.”</div>
        </div>
        <p className={s.chDeck}>
          Before any real data flows, the browser and the server trade two opening packets:
          a <em>ClientHello</em> and a <em>ServerHello</em>. They announce themselves, agree
          on the rules of the conversation, and each contribute a piece of secret math the
          other will use later.
        </p>
      </section>

      <section ref={scrolly1Ref} className={s.scrolly}>
        <div ref={dots1Ref} className={s.scrollyDots}>
          <div className={`d ${step1 >= 0 ? 'on' : ''}`} />
          <div className={`d ${step1 >= 1 ? 'on' : ''}`} />
          <div className={`d ${step1 >= 2 ? 'on' : ''}`} />
        </div>
        <div className={s.pin}>
          <div className={s.stage}>
            <div className={s.gridBg} />
            <div className={s.stageTitle}>Scene <b>01</b> · The opening packets</div>
            <div className={s.stageClock}>{clock1}</div>

            <div className={`${s.actor} ${s.actorClient}`}>
              <div className="icon">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#7ab8ff" strokeWidth="1.4">
                  <rect x="2" y="4" width="20" height="14" rx="2" />
                  <path d="M2 16h20M9 21h6M12 18v3" />
                </svg>
              </div>
              <div className="lbl">Browser</div>
              <div className="sub">your laptop</div>
            </div>
            <div className={`${s.actor} ${s.actorServer}`}>
              <div className="icon">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#e8b04a" strokeWidth="1.4">
                  <rect x="3" y="4" width="18" height="6" rx="1.5" />
                  <rect x="3" y="14" width="18" height="6" rx="1.5" />
                  <circle cx="7" cy="7" r=".8" fill="#e8b04a" />
                  <circle cx="7" cy="17" r=".8" fill="#e8b04a" />
                </svg>
              </div>
              <div className="lbl">Server</div>
              <div className="sub">bank.example</div>
            </div>

            <svg className={s.diagram} viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid meet">
              <line x1="180" y1="350" x2="820" y2="350" stroke="rgba(243,238,228,.18)" strokeWidth="1" strokeDasharray="4 6" />
              <g ref={pkt1Ref} opacity="0">
                <rect x="-80" y="-22" width="160" height="44" rx="7" fill="#15181f" stroke="#7ab8ff" strokeWidth="1" />
                <text x="0" y="-2" textAnchor="middle" fill="#7ab8ff" fontFamily="JetBrains Mono" fontSize="10" letterSpacing="1.5">CLIENT&#160;HELLO</text>
                <text x="0" y="14" textAnchor="middle" fill="#f3eee4" fontFamily="JetBrains Mono" fontSize="9" opacity=".7">+ random + ciphers</text>
              </g>
              <g ref={pkt2Ref} opacity="0">
                <rect x="-80" y="-22" width="160" height="44" rx="7" fill="#15181f" stroke="#e8b04a" strokeWidth="1" />
                <text x="0" y="-2" textAnchor="middle" fill="#e8b04a" fontFamily="JetBrains Mono" fontSize="10" letterSpacing="1.5">SERVER&#160;HELLO</text>
                <text x="0" y="14" textAnchor="middle" fill="#f3eee4" fontFamily="JetBrains Mono" fontSize="9" opacity=".7">+ random + cert</text>
              </g>
            </svg>

            <div ref={detail1Ref} className={`${s.packet} ${s.packetClientOut}`} style={{ left: '50%', top: '62%', transform: 'translate(-50%,0)', opacity: 0, width: 280 }}>
              <div className="tag">CLIENT HELLO</div>
              <div className="row"><span>tls_version</span><span>1.3</span></div>
              <div className="row"><span>random</span><span>0xA47F…3CD2</span></div>
              <div className="row"><span>cipher_suites</span><span>[3 options]</span></div>
              <div className="row"><span>key_share</span><span>X25519 pub</span></div>
              <div className="row"><span>sni</span><span>bank.example</span></div>
            </div>
            <div ref={detail2Ref} className={`${s.packet} ${s.packetServerOut}`} style={{ left: '50%', top: '62%', transform: 'translate(-50%,0)', opacity: 0, width: 300 }}>
              <div className="tag">SERVER HELLO</div>
              <div className="row"><span>chosen_cipher</span><span>AES_128_GCM</span></div>
              <div className="row"><span>random</span><span>0x7B11…E099</span></div>
              <div className="row"><span>key_share</span><span>X25519 pub</span></div>
              <div className="row"><span>certificate</span><span>📄 attached</span></div>
              <div className="row"><span>signature</span><span>RSA-PSS sig</span></div>
            </div>
          </div>

          <div className={s.copy}>
            <div className={s.copyInner}>
              <div className={`${s.step} ${step1 === 0 ? s.active : ''}`}>
                <div className={s.stepnum}>Step 01 · Browser speaks first</div>
                <p className={s.simple}>“Hi, I’m a browser. Here are the recipes I know, and a random number to remember me by.”</p>
                <h3>Browser sends a <em>ClientHello.</em></h3>
                <p>
                  One packet, fired off the moment the TCP connection is open. It’s a calling
                  card. Who you are, what languages you speak, and a fresh random number
                  nobody has ever seen before.
                </p>
              </div>

              <div className={`${s.step} ${step1 === 1 ? s.active : ''}`}>
                <div className={s.stepnum}>Step 02 · Server replies</div>
                <p className={s.simple}>“Hi back. I picked one of your recipes, here’s my random number, and here’s my passport.”</p>
                <h3>Server sends a <em>ServerHello.</em></h3>
                <p>
                  The server picks a ciphersuite from the menu, generates its own random, and
                  tucks in a <strong>certificate</strong>. Think of it as a passport that says
                  <em> “I am bank.example, signed by an authority your browser already trusts.”</em>
                </p>
              </div>

              <div className={`${s.step} ${step1 === 2 ? s.active : ''}`}>
                <div className={s.stepnum}>Round 01 done</div>
                <p className={s.simple}>One round trip. About 40 milliseconds. Both sides now have everything they need to make a secret.</p>
                <h3>The opening is <em>over.</em></h3>
                <p>
                  Two packets, both still in plaintext. No data has been exchanged yet, but the
                  stage is set. Each side is holding a random number, the other side’s <em>key
                  share</em>, and a list of agreed rules.
                </p>
                <div className={s.codecaption}>→ next: how those key shares become a shared secret</div>
              </div>
            </div>
          </div>
        </div>
        <div className={s.spacer3} />
      </section>

      {/* DEEPER on chapter 01 */}
      <section className={s.deeper}>
        <div className={s.deeperInner}>
          <div className="label">More detail · for the curious</div>
          <h3>What’s <em>actually</em> in those two packets.</h3>

          <p>
            <strong>The random numbers</strong> aren’t decorative. Each side will mix its own
            random and the other’s into the final secret. That way, <em>even the attacker who
            recorded yesterday’s handshake</em> can’t replay it. Today’s randoms are different.
          </p>

          <p>
            <strong>The cipher list</strong> is the browser saying <em>“I can do AES-128-GCM,
            ChaCha20-Poly1305, or AES-256-GCM. Pick one.”</em> The server picks. That’s how
            clients and servers from different decades can still talk to each other safely.
          </p>

          <p>
            <strong>The key_share</strong> is the trick of TLS 1.3. The browser doesn’t wait
            to be asked. It sends its half of a Diffie-Hellman key exchange right there, in
            the very first packet. The server replies with its half. That’s why TLS 1.3
            finishes a handshake in <em>one round trip</em>, where TLS 1.2 needed two.
          </p>

          <div className={s.aside}>
            <b>Footnote · the certificate</b>
            A few kilobytes of slightly-tortured ASN.1 binary. Inside: a domain name, a public key,
            an expiry date, and a chain of cryptographic signatures leading back to a “root
            certificate authority” your browser was born trusting. Mac and Windows ship with about
            150 of them.
          </div>

          <p>
            And tucked alongside the certificate, a <strong>CertificateVerify</strong>. The
            server signs everything it has said so far with the private key matching the
            certificate. <em>Anyone</em> could forward a certificate they intercepted, but
            only the real owner can produce that signature.
          </p>
        </div>
      </section>

      {/* CHAPTER 02 · THE SECRET */}
      <section className={s.chapter}>
        <div className={s.chNum}>Chapter 02 · The secret</div>
        <h2>They agree on a <em>secret,</em> out loud.</h2>
        <div className={s.tldr}>
          <div className={s.tldrLbl}>In a sentence</div>
          <div className={s.tldrSaid}>“Each side picks a number, never tells, and somehow they both end up with the <em>same</em> answer.”</div>
        </div>
        <p className={s.chDeck}>
          This is the part that feels impossible. The browser and the server end up sharing a
          secret nobody else knows. Yet every byte they exchanged was visible to anyone
          listening. The math behind it is called <em>Diffie-Hellman.</em>
        </p>
      </section>

      <section ref={scrolly2Ref} className={s.scrolly}>
        <div ref={dots2Ref} className={s.scrollyDots}>
          <div className={`d ${step2 >= 0 ? 'on' : ''}`} />
          <div className={`d ${step2 >= 1 ? 'on' : ''}`} />
          <div className={`d ${step2 >= 2 ? 'on' : ''}`} />
          <div className={`d ${step2 >= 3 ? 'on' : ''}`} />
        </div>
        <div className={s.pin}>
          <div className={s.stage}>
            <div className={s.gridBg} />
            <div className={s.stageTitle}>Scene <b>02</b> · The Diffie-Hellman trick</div>
            <div className={s.stageClock}>t ≈ 40 ms</div>

            <svg className={s.diagram} viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid meet">
              <g fontFamily="JetBrains Mono" fontSize="11" letterSpacing="1.5" fill="#7ab8ff">
                <text x="180" y="80" textAnchor="middle">CLIENT</text>
              </g>
              <g fontFamily="JetBrains Mono" fontSize="11" letterSpacing="1.5" fill="#e8b04a">
                <text x="820" y="80" textAnchor="middle">SERVER</text>
              </g>
              <line x1="180" y1="100" x2="180" y2="640" stroke="rgba(122,184,255,.18)" strokeWidth=".5" />
              <line x1="820" y1="100" x2="820" y2="640" stroke="rgba(232,176,74,.18)" strokeWidth=".5" />
              <line x1="500" y1="100" x2="500" y2="640" stroke="rgba(243,238,228,.08)" strokeDasharray="4 6" />
              <text x="500" y="80" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="#7c7466" letterSpacing="2">· THE WIRE ·</text>

              <g ref={dhRefs['priv-c']} opacity="0">
                <rect x="100" y="140" width="160" height="44" rx="6" fill="#15181f" stroke="rgba(122,184,255,.6)" />
                <text x="180" y="158" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#7c7466" letterSpacing="1.5">PRIVATE&#160;a</text>
                <text x="180" y="175" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill="#7ab8ff">0x4f1e…</text>
              </g>
              <g ref={dhRefs['priv-s']} opacity="0">
                <rect x="740" y="140" width="160" height="44" rx="6" fill="#15181f" stroke="rgba(232,176,74,.6)" />
                <text x="820" y="158" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#7c7466" letterSpacing="1.5">PRIVATE&#160;b</text>
                <text x="820" y="175" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill="#e8b04a">0xc302…</text>
              </g>

              <g ref={dhRefs['pub-c']} opacity="0">
                <rect x="100" y="220" width="160" height="44" rx="6" fill="#15181f" stroke="rgba(122,184,255,.4)" />
                <text x="180" y="238" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#7c7466" letterSpacing="1.5">A = g^a&#160;mod&#160;p</text>
                <text x="180" y="255" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill="#7ab8ff">0xb91d…</text>
              </g>
              <g ref={dhRefs['pub-s']} opacity="0">
                <rect x="740" y="220" width="160" height="44" rx="6" fill="#15181f" stroke="rgba(232,176,74,.4)" />
                <text x="820" y="238" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#7c7466" letterSpacing="1.5">B = g^b&#160;mod&#160;p</text>
                <text x="820" y="255" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill="#e8b04a">0x7e44…</text>
              </g>

              <g ref={dhRefs['send-c']} opacity="0">
                <path d="M260 330 L740 330" stroke="#7ab8ff" strokeWidth="1.2" strokeDasharray="6 4" />
                <polygon points="740,330 730,326 730,334" fill="#7ab8ff" />
                <text x="500" y="320" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="#7ab8ff" letterSpacing="2">A&#160;→</text>
              </g>
              <g ref={dhRefs['send-s']} opacity="0">
                <path d="M740 380 L260 380" stroke="#e8b04a" strokeWidth="1.2" strokeDasharray="6 4" />
                <polygon points="260,380 270,376 270,384" fill="#e8b04a" />
                <text x="500" y="370" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="#e8b04a" letterSpacing="2">←&#160;B</text>
              </g>

              <g ref={dhRefs['mix-c']} opacity="0">
                <rect x="100" y="430" width="160" height="50" rx="6" fill="#15181f" stroke="rgba(122,184,255,.5)" />
                <text x="180" y="450" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#7c7466" letterSpacing="1.5">B^a&#160;mod&#160;p</text>
                <text x="180" y="468" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill="#e8b04a">= S</text>
              </g>
              <g ref={dhRefs['mix-s']} opacity="0">
                <rect x="740" y="430" width="160" height="50" rx="6" fill="#15181f" stroke="rgba(232,176,74,.5)" />
                <text x="820" y="450" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#7c7466" letterSpacing="1.5">A^b&#160;mod&#160;p</text>
                <text x="820" y="468" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill="#e8b04a">= S</text>
              </g>

              <g ref={dhRefs['key']} opacity="0">
                <rect x="380" y="540" width="240" height="60" rx="10" fill="#15181f" stroke="#e8b04a" strokeWidth="1.5" filter="drop-shadow(0 0 24px rgba(232,176,74,.45))" />
                <text x="500" y="562" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#e8b04a" letterSpacing="2">SHARED&#160;SECRET</text>
                <text x="500" y="585" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="13" fill="#f3eee4">S = 0x9c3a…d77b</text>
              </g>

              <g ref={dhRefs['eve']} opacity="0">
                <circle cx="500" cy="660" r="28" fill="#15181f" stroke="#f06b5f" strokeWidth="1" />
                <text x="500" y="664" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill="#f06b5f">eve?</text>
                <text x="500" y="700" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#f06b5f" letterSpacing="1.5" opacity=".75">SAW&#160;A,&#160;B&#160;·&#160;CAN&#39;T&#160;COMPUTE&#160;S</text>
              </g>
            </svg>
          </div>

          <div className={s.copy}>
            <div className={s.copyInner}>
              <div className={`${s.step} ${step2 === 0 ? s.active : ''}`}>
                <div className={s.stepnum}>Beat 01</div>
                <p className={s.simple}>Each side picks a private number, and never tells anyone.</p>
                <h3>Two <em>secrets</em>, never spoken.</h3>
                <p>
                  The browser thinks of a number, <em>a</em>. The server thinks of a number,
                  <em> b</em>. Each computes a <strong>public</strong> partner from it using math
                  everybody has agreed on.
                </p>
              </div>

              <div className={`${s.step} ${step2 === 1 ? s.active : ''}`}>
                <div className={s.stepnum}>Beat 02</div>
                <p className={s.simple}>They shout the <em>public</em> halves across the wire. Eavesdroppers welcome.</p>
                <h3>The exchange happens <em>in the open.</em></h3>
                <p>
                  <strong>A</strong> goes to the server. <strong>B</strong> comes back to the browser.
                  Anyone listening (your ISP, the cafe Wi-Fi) copies down both numbers. <em>That’s fine.</em>
                </p>
              </div>

              <div className={`${s.step} ${step2 === 2 ? s.active : ''}`}>
                <div className={s.stepnum}>Beat 03</div>
                <p className={s.simple}>They each combine their own secret with the other’s public half. They get the <em>same</em> answer.</p>
                <h3>One number, arrived at <em>twice.</em></h3>
                <p>
                  The browser computes <em>B<sup>a</sup></em>. The server computes <em>A<sup>b</sup></em>.
                  By the math of exponents, those are the <strong>same number</strong>. Call it
                  <em> S</em>. They’ve agreed on a secret without sending it.
                </p>
              </div>

              <div className={`${s.step} ${step2 === 3 ? s.active : ''}`}>
                <div className={s.stepnum}>Beat 04</div>
                <p className={s.simple}>An eavesdropper sees A and B but can’t reverse them back to <em>a</em> or <em>b</em>.</p>
                <h3>Eve is <em>stuck.</em></h3>
                <p>
                  To get <em>S</em>, an attacker would have to “undo” the math, recovering
                  <em> a</em> from <em>A</em>. That problem is, as far as humanity knows,
                  easy in one direction and crushingly hard in the other. With modern
                  parameters, undoing it would take
                  <em> longer than the universe has been around.</em>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className={s.spacer4} />
      </section>

      <section className={s.deeper}>
        <div className={s.deeperInner}>
          <div className="label">More detail · for the curious</div>
          <h3>Why it actually <em>works.</em></h3>

          <p>
            The math is one identity, written down by Whitfield Diffie and Martin Hellman in
            1976. Pick a big prime <code>p</code> and a number <code>g</code>. Both sides agree
            on these in advance. They’re not secrets.
          </p>

          <p>
            The browser picks <em>a</em>, computes <code>A = g<sup>a</sup> mod p</code>, and sends
            <em> A</em>. The server picks <em>b</em>, computes <code>B = g<sup>b</sup> mod p</code>,
            and sends <em>B</em>.
          </p>

          <p>
            Now the browser raises the server’s <em>B</em> to its own <em>a</em>:
            <code> B<sup>a</sup> = g<sup>ba</sup></code>. The server raises <em>A</em> to its own
            <em> b</em>: <code>A<sup>b</sup> = g<sup>ab</sup></code>. Same number.
          </p>

          <div className={s.aside}>
            <b>Footnote · the hard problem</b>
            To compute <em>a</em> from <em>A</em>, you’d need to solve the <em>discrete logarithm
            problem</em>: “what exponent did <code>g</code> get raised to, to produce <code>A</code>,
            modulo <code>p</code>?” For 2048-bit primes, no known classical algorithm runs in
            reasonable time. (A sufficiently large quantum computer running Shor’s algorithm
            <em> would</em> break this, which is why post-quantum crypto is hot research.)
          </div>

          <p>
            In practice, modern TLS uses an elliptic-curve flavor of the same trick. Usually
            <strong> X25519</strong>. Same shape, smaller numbers, faster math. The shared
            secret <em>S</em> is then run through a key-derivation function (HKDF) that
            produces a <em>family</em> of keys: one for the client to encrypt with, one for
            the server, plus matching keys for message-authentication.
          </p>
        </div>
      </section>

      {/* CHAPTER 03 · FINISHED */}
      <section className={s.chapter}>
        <div className={s.chNum}>Chapter 03 · The padlock</div>
        <h2>They <em>seal</em> the channel.</h2>
        <div className={s.tldr}>
          <div className={s.tldrLbl}>In a sentence</div>
          <div className={s.tldrSaid}>“Quick double-check that we both got the same secret. Then everything from here is encrypted.”</div>
        </div>
        <p className={s.chDeck}>
          Each side sends one last verification message. If they match, the handshake is done,
          a padlock appears in your address bar, and every byte after this is locked with the
          keys they just agreed on.
        </p>
      </section>

      <section ref={scrolly3Ref} className={s.scrolly}>
        <div ref={dots3Ref} className={s.scrollyDots}>
          <div className={`d ${step3 >= 0 ? 'on' : ''}`} />
          <div className={`d ${step3 >= 1 ? 'on' : ''}`} />
          <div className={`d ${step3 >= 2 ? 'on' : ''}`} />
        </div>
        <div className={s.pin}>
          <div ref={stage3Ref} className={s.stage}>
            <div className={s.gridBg} />
            <div className={s.stageTitle}>Scene <b>03</b> · The padlock</div>
            <div className={s.stageClock}>t ≈ 80 ms</div>

            <div className={`${s.actor} ${s.actorClient}`}>
              <div className="icon">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#7ab8ff" strokeWidth="1.4">
                  <rect x="2" y="4" width="20" height="14" rx="2" />
                  <path d="M2 16h20M9 21h6M12 18v3" />
                </svg>
              </div>
              <div className="lbl">Browser</div>
            </div>
            <div className={`${s.actor} ${s.actorServer}`}>
              <div className="icon">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#e8b04a" strokeWidth="1.4">
                  <rect x="3" y="4" width="18" height="6" rx="1.5" />
                  <rect x="3" y="14" width="18" height="6" rx="1.5" />
                  <circle cx="7" cy="7" r=".8" fill="#e8b04a" />
                  <circle cx="7" cy="17" r=".8" fill="#e8b04a" />
                </svg>
              </div>
              <div className="lbl">Server</div>
            </div>

            <svg className={s.diagram} viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid meet">
              <line x1="180" y1="350" x2="820" y2="350" stroke="rgba(243,238,228,.12)" strokeDasharray="4 6" />
            </svg>

            <div ref={finishedCRef} className={`${s.packet} ${s.packetClientOut}`} style={{ left: '18%', top: '64%', width: 230, opacity: 0 }}>
              <div className="tag">CLIENT FINISHED</div>
              <div className="row"><span>verify_data</span><span>HMAC(S, …)</span></div>
              <div className="row"><span>encrypted</span><span>✓</span></div>
            </div>
            <div ref={finishedSRef} className={`${s.packet} ${s.packetServerOut}`} style={{ right: '18%', top: '64%', width: 230, opacity: 0 }}>
              <div className="tag">SERVER FINISHED</div>
              <div className="row"><span>verify_data</span><span>HMAC(S, …)</span></div>
              <div className="row"><span>encrypted</span><span>✓</span></div>
            </div>

            <div ref={lockRef} className={s.bigLock}>
              <svg width="180" height="180" viewBox="0 0 200 200">
                <defs>
                  <radialGradient id="lockG" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#e8b04a" stopOpacity=".6" />
                    <stop offset="100%" stopColor="#e8b04a" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="100" cy="100" r="90" fill="url(#lockG)" />
                <g stroke="#e8b04a" fill="none" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M75 95 v-15 a25 25 0 0 1 50 0 v15" />
                  <rect x="62" y="95" width="76" height="60" rx="8" fill="rgba(14,16,20,.85)" />
                </g>
                <circle cx="100" cy="120" r="5" fill="#e8b04a" />
                <line x1="100" y1="125" x2="100" y2="142" stroke="#e8b04a" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          <div className={s.copy}>
            <div className={s.copyInner}>
              <div className={`${s.step} ${step3 === 0 ? s.active : ''}`}>
                <div className={s.stepnum}>Beat 01 · Finished</div>
                <p className={s.simple}>“Just to be sure: hash everything we said, mix in the secret, send it back.”</p>
                <h3>A <em>verification</em> message.</h3>
                <p>
                  Each side computes a hash of every byte exchanged, mixed with the shared secret,
                  and sends it. If even one bit was tampered with along the way, the two hashes
                  won’t match and the connection dies.
                </p>
              </div>

              <div className={`${s.step} ${step3 === 1 ? s.active : ''}`}>
                <div className={s.stepnum}>Beat 02 · Padlock</div>
                <p className={s.simple}>The handshake is done. The browser draws the padlock.</p>
                <h3>The channel is <em>sealed.</em></h3>
                <p>
                  Total elapsed time: roughly <em>80 milliseconds.</em> From here on, every HTTP
                  request and response is wrapped in <strong>AES-128-GCM</strong> with the keys
                  derived from <em>S</em>. The wire sees only ciphertext.
                </p>
              </div>

              <div className={`${s.step} ${step3 === 2 ? s.active : ''}`}>
                <div className={s.stepnum}>Beat 03 · Real data</div>
                <p className={s.simple}>Now the actual conversation begins.</p>
                <h3>Two strangers, in <em>private.</em></h3>
                <p>
                  Your password, your cookies, every pixel of your bank dashboard. All
                  unreadable to anyone standing between your laptop and the server. Until you
                  close the tab and the keys are <em>thrown away.</em>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className={s.spacer3} />
      </section>

      <section className={s.deeper}>
        <div className={s.deeperInner}>
          <div className="label">More detail · for the curious</div>
          <h3>What “encrypted” actually <em>means.</em></h3>
          <p>
            AES-128-GCM is a symmetric cipher: same key for encryption and decryption. Each TLS
            <em> record</em> (a chunk of up to 16 KB) is encrypted with the key, plus a unique
            counter, plus an <em>authentication tag</em> that proves the record wasn’t modified.
          </p>
          <p>
            That tag is the difference between <em>encrypted</em> and <em>encrypted-and-trusted</em>.
            Without it, an attacker could flip bits in the ciphertext and the recipient would
            decrypt to garbage without knowing. With it, any tampering is detected
            immediately, and the connection is torn down.
          </p>
          <div className={s.aside}>
            <b>Footnote · forward secrecy</b>
            Because <em>a</em> and <em>b</em> are generated fresh for each connection and discarded
            afterward, even if someone steals the server’s long-term private key tomorrow, they
            <em> still</em> can’t decrypt today’s recorded traffic. This property is called
            <em> perfect forward secrecy.</em>
          </div>
        </div>
      </section>

      {/* Live demo */}
      <section className={s.outro}>
        <div>
          <h2>Try it. The whole thing, <em>live.</em></h2>
          <p style={{ marginTop: 24 }}>
            A simulated handshake. The same shape as the real thing, slowed down so you can
            read it. Press the button and watch the messages fly.
          </p>
          <p style={{ marginTop: 16, color: 'var(--color-muted)', fontSize: 16 }}>
            In real life, all of this happens in roughly the time it takes you to blink. Twice.
            Every time you tap a link.
          </p>
        </div>

        <div className={s.demo}>
          <div className={s.demoH}>
            <span><span className={s.dot} />tls/1.3 simulator</span>
            <span>{demoClock}</span>
          </div>
          <div>
            {demoLog.map((entry) => {
              if (entry.final) {
                return (
                  <div
                    key="final"
                    className={`${s.demoLine} ${entry.visible ? 'show' : ''}`}
                    style={{ color: 'var(--color-accent)', marginTop: 8, borderTop: '1px dashed var(--color-rule)', paddingTop: 8 }}
                  >
                    {entry.txt}
                  </div>
                );
              }
              const arrow = entry.side === 'c' ? '→' : '←';
              return (
                <div key={entry.id} className={`${s.demoLine} ${entry.side} ${entry.visible ? 'show' : ''}`}>
                  <span style={{ display: 'inline-block', width: 42, color: 'var(--color-muted)' }}>
                    {String(entry.t).padStart(3, ' ')}ms
                  </span>
                  {entry.side === 'c' ? (
                    <>
                      <span>client</span>
                      <span className="arrow">{arrow}</span>
                      <span style={{ color: 'var(--color-muted)' }}>server</span>
                    </>
                  ) : (
                    <>
                      <span style={{ color: 'var(--color-muted)' }}>client</span>
                      <span className="arrow">{arrow}</span>
                      <span>server</span>
                    </>
                  )}
                  &nbsp;&nbsp;<b>{entry.txt}</b>
                  {entry.note && <>&nbsp;&nbsp;<span className="note">// {entry.note}</span></>}
                </div>
              );
            })}
          </div>
          <div className={s.demoCtrls}>
            <button onClick={runDemo} disabled={running}>▶ Run handshake</button>
            <button onClick={clearDemo}>↺ Reset</button>
          </div>
        </div>
      </section>

      <div className={s.footnav}>
        <Link href="/">← Back to the index</Link>
        <span className="meta">№ 01 · Spring 2026</span>
      </div>
    </>
  );
}
