import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";


const CODE_BLOCKS = [
  [{ t: "root@0x1337:~#", c: "#14FFEC" }],
  [{ t: "  import", c: "#0D7377" }, { t: " exploit", c: "#14FFEC" }],
  [{ t: "  scan(", c: "#14FFEC" }, { t: "'192.168.1.*'", c: "#0D7377" }, { t: ")", c: "#14FFEC" }],
  [{ t: "  bypass(", c: "#14FFEC" }, { t: "firewall", c: "#0D7377" }, { t: ")", c: "#14FFEC" }],
  [{ t: "  inject(", c: "#14FFEC" }, { t: "payload", c: "#0D7377" }, { t: ")", c: "#14FFEC" }],
  [{ t: "  //", c: "#444" }, { t: " access granted", c: "#444" }],
  [{ t: "  return", c: "#0D7377" }, { t: " 0x1337", c: "#14FFEC" }],
];

function HackerAnimation() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const NS = "http://www.w3.org/2000/svg";
    const svg = svgRef.current;
    if (!svg) return;

    const SCREEN_X = 48, SCREEN_Y = 162, LINE_H = 11, PAD_X = 6, PAD_Y = 8, MAX_LINES = 6;
    const CHAR_W = 5.05;
    const getLineY = (i: number) => SCREEN_Y + PAD_Y + i * LINE_H;

    let destroyed = false;
    const timeouts: ReturnType<typeof setTimeout>[] = [];
    const later = (fn: () => void, ms: number) => { const t = setTimeout(fn, ms); timeouts.push(t); };

    const codeGroup = document.createElementNS(NS, "g");
    codeGroup.setAttribute("clip-path", "url(#screenClip)");
    codeGroup.setAttribute("font-family", "'Courier New',monospace");
    codeGroup.setAttribute("font-size", "8");
    svg.appendChild(codeGroup);

    const cursorEl = document.createElementNS(NS, "rect");
    cursorEl.setAttribute("width", "4");
    cursorEl.setAttribute("height", "8");
    cursorEl.setAttribute("rx", "1");
    cursorEl.setAttribute("fill", "#14FFEC");
    codeGroup.appendChild(cursorEl);

    let cursorVisible = true;
    const cursorInterval = setInterval(() => {
      if (!destroyed) { cursorVisible = !cursorVisible; cursorEl.setAttribute("opacity", cursorVisible ? "1" : "0"); }
    }, 530);

    let lineEls: (SVGElement & { _isTyping?: boolean })[] = [];
    let displayedLines: { t: string; c: string }[][] = [];
    let currentLine = 0, currentSegment = 0, currentChar = 0, charBuffer = "";

    function renderLines() {
      lineEls.filter(e => !e._isTyping).forEach(e => e.remove());
      lineEls = lineEls.filter(e => e._isTyping);
      const visible = displayedLines.slice(Math.max(0, displayedLines.length - MAX_LINES));
      visible.forEach((segs, i) => {
        const y = getLineY(i); let x = SCREEN_X + PAD_X;
        segs.forEach(seg => {
          const t = document.createElementNS(NS, "text") as SVGElement & { _isTyping?: boolean };
          t.setAttribute("x", String(x)); t.setAttribute("y", String(y)); t.setAttribute("fill", seg.c);
          (t as SVGTextElement).textContent = seg.t;
          codeGroup.insertBefore(t, cursorEl); lineEls.push(t);
          x += seg.t.length * CHAR_W;
        });
      });
    }

    function clearTypingEls() {
      lineEls.filter(e => e._isTyping).forEach(e => e.remove());
      lineEls = lineEls.filter(e => !e._isTyping);
    }

    function moveCursor(x: number, y: number) {
      cursorEl.setAttribute("x", String(x)); cursorEl.setAttribute("y", String(y - 7));
    }

    function typeNextChar() {
      if (destroyed) return;
      if (currentLine >= CODE_BLOCKS.length) { later(reset, 1400); return; }
      const segs = CODE_BLOCKS[currentLine];
      if (currentSegment >= segs.length) {
        displayedLines.push(segs.map(s => ({ ...s })));
        if (displayedLines.length > MAX_LINES) displayedLines.shift();
        currentLine++; currentSegment = 0; currentChar = 0; charBuffer = "";
        clearTypingEls(); renderLines();
        const idx = Math.min(displayedLines.length, MAX_LINES - 1);
        moveCursor(SCREEN_X + PAD_X, getLineY(idx));
        later(typeNextChar, 180); return;
      }
      const seg = segs[currentSegment];
      if (currentChar < seg.t.length) {
        charBuffer += seg.t[currentChar]; currentChar++;
        clearTypingEls();
        const idx = Math.min(displayedLines.length, MAX_LINES - 1);
        const y = getLineY(idx); let x = SCREEN_X + PAD_X;
        for (let s = 0; s < currentSegment; s++) {
          const el = document.createElementNS(NS, "text") as SVGElement & { _isTyping?: boolean };
          el.setAttribute("x", String(x)); el.setAttribute("y", String(y)); el.setAttribute("fill", segs[s].c);
          (el as SVGTextElement).textContent = segs[s].t; el._isTyping = true;
          codeGroup.insertBefore(el, cursorEl); lineEls.push(el);
          x += segs[s].t.length * CHAR_W;
        }
        const el = document.createElementNS(NS, "text") as SVGElement & { _isTyping?: boolean };
        el.setAttribute("x", String(x)); el.setAttribute("y", String(y)); el.setAttribute("fill", seg.c);
        (el as SVGTextElement).textContent = charBuffer; el._isTyping = true;
        codeGroup.insertBefore(el, cursorEl); lineEls.push(el);
        x += charBuffer.length * CHAR_W;
        moveCursor(x, y);
        later(typeNextChar, 35 + Math.random() * 45);
      } else {
        currentSegment++; currentChar = 0; charBuffer = "";
        later(typeNextChar, 25);
      }
    }

    function reset() {
      if (destroyed) return;
      displayedLines = []; currentLine = 0; currentSegment = 0; currentChar = 0; charBuffer = "";
      clearTypingEls(); lineEls.forEach(e => e.remove()); lineEls = [];
      moveCursor(SCREEN_X + PAD_X, getLineY(0));
      later(typeNextChar, 400);
    }

    moveCursor(SCREEN_X + PAD_X, getLineY(0));
    later(typeNextChar, 600);

    return () => {
      destroyed = true;
      clearInterval(cursorInterval);
      timeouts.forEach(clearTimeout);
      codeGroup.remove();
    };
  }, []);

  return (
    <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", padding: "2.5rem 0" }}>
      {/* orbit rings */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
        <div style={{ position: "absolute", width: 300, height: 300, borderRadius: "50%", border: "1px dashed rgba(13,115,119,0.35)" }} />
        <div style={{ position: "absolute", width: 410, height: 410, borderRadius: "50%", border: "1px dashed rgba(13,115,119,0.18)" }} />
        <div style={{ position: "absolute", width: 510, height: 510, borderRadius: "50%", border: "1px dashed rgba(13,115,119,0.09)" }} />
      </div>
      {/* ambient glow */}
      <div style={{ position: "absolute", width: 280, height: 280, borderRadius: "50%", background: "radial-gradient(circle, rgba(20,255,236,0.08) 0%, transparent 68%)", pointerEvents: "none" }} />

      <svg
        ref={svgRef}
        style={{ position: "relative", zIndex: 10, animation: "float 3.2s ease-in-out infinite", filter: "drop-shadow(0 14px 38px rgba(20,255,236,0.28))" }}
        width="260" height="300" viewBox="0 0 240 290"
        fill="none" xmlns="http://www.w3.org/2000/svg"
        role="img" aria-label="Hacker typing on laptop"
      >
        <defs>
          <radialGradient id="faceGrad" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#c8e8e6"/>
            <stop offset="100%" stopColor="#8fc4c2"/>
          </radialGradient>
          <radialGradient id="hoodieGrad" cx="40%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#323232"/>
            <stop offset="100%" stopColor="#212121"/>
          </radialGradient>
          <radialGradient id="screenGrad" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#14FFEC" stopOpacity="0.25"/>
            <stop offset="100%" stopColor="#14FFEC" stopOpacity="0"/>
          </radialGradient>
          <radialGradient id="hairGrad" cx="50%" cy="30%" r="60%">
            <stop offset="0%" stopColor="#444"/>
            <stop offset="100%" stopColor="#1a1a1a"/>
          </radialGradient>
          <linearGradient id="laptopGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#323232"/>
            <stop offset="100%" stopColor="#212121"/>
          </linearGradient>
          <linearGradient id="laptopBase" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#323232"/>
            <stop offset="100%" stopColor="#1a1a1a"/>
          </linearGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#14FFEC" floodOpacity="0.18"/>
          </filter>
          <clipPath id="screenClip">
            <rect x="48" y="152" width="148" height="84" rx="4"/>
          </clipPath>
        </defs>

        <ellipse cx="120" cy="282" rx="72" ry="7" fill="#0D7377" opacity="0.18"/>
        <rect x="28" y="148" width="184" height="108" rx="10" fill="url(#laptopGrad)" filter="url(#softShadow)"/>
        <rect x="28" y="148" width="184" height="108" rx="10" stroke="#0D7377" strokeWidth="1" strokeOpacity="0.7"/>
        <rect x="36" y="155" width="168" height="94" rx="6" fill="#1a1a1a"/>
        <rect x="48" y="152" width="144" height="84" rx="3" fill="#0a0f0f"/>
        <rect x="48" y="152" width="144" height="84" rx="3" fill="url(#screenGrad)" style={{ animation: "screenPulse 2.5s ease-in-out infinite" }}/>
        <rect x="48" width="144" height="2.5" fill="#14FFEC" opacity="0.07" rx="1">
          <animate attributeName="y" from="152" to="232" dur="2.2s" repeatCount="indefinite"/>
        </rect>
        <rect x="48" y="152" width="144" height="2" rx="1" fill="#0D7377" opacity="0.6"/>
        <rect x="18" y="254" width="204" height="12" rx="4" fill="url(#laptopBase)" stroke="#0D7377" strokeWidth="0.6" strokeOpacity="0.5"/>
        <rect x="75" y="264" width="90" height="4" rx="2" fill="#1a1a1a"/>
        {[36,47,58,160,171,182].map(x => (
          <rect key={x} x={x} y="257" width="8" height="5" rx="1" fill="#323232" stroke="#14FFEC" strokeWidth="0.3" strokeOpacity="0.4"/>
        ))}

        <g style={{ animation: "typeLeft 0.25s ease-in-out infinite", transformOrigin: "62px 250px" }}>
          <ellipse cx="62" cy="246" rx="16" ry="10" fill="url(#faceGrad)"/>
          <rect x="48" y="238" width="28" height="10" rx="5" fill="#c8e8e6"/>
          <ellipse cx="52" cy="237" rx="4" ry="3" fill="#c8e8e6"/>
          <ellipse cx="60" cy="235" rx="4" ry="3.5" fill="#c8e8e6"/>
          <ellipse cx="68" cy="236" rx="4" ry="3" fill="#c8e8e6"/>
          <ellipse cx="75" cy="238" rx="3" ry="2.5" fill="#c8e8e6"/>
        </g>
        <g style={{ animation: "typeRight 0.25s ease-in-out infinite 125ms", transformOrigin: "178px 250px" }}>
          <ellipse cx="178" cy="246" rx="16" ry="10" fill="url(#faceGrad)"/>
          <rect x="164" y="238" width="28" height="10" rx="5" fill="#c8e8e6"/>
          <ellipse cx="168" cy="237" rx="4" ry="3" fill="#c8e8e6"/>
          <ellipse cx="175" cy="235" rx="4" ry="3.5" fill="#c8e8e6"/>
          <ellipse cx="183" cy="236" rx="4" ry="3" fill="#c8e8e6"/>
          <ellipse cx="190" cy="238" rx="3" ry="2.5" fill="#c8e8e6"/>
        </g>

        <path d="M42 95 Q38 50 120 48 Q202 50 198 95 L192 148 Q120 162 48 148 Z" fill="url(#hoodieGrad)"/>
        <path d="M80 100 L80 120 L100 120 L100 140" stroke="#0D7377" strokeWidth="0.9" strokeOpacity="0.5" fill="none"/>
        <path d="M150 100 L150 115 L135 115 L135 135" stroke="#0D7377" strokeWidth="0.9" strokeOpacity="0.5" fill="none"/>
        <circle cx="80" cy="100" r="2" fill="#14FFEC" opacity="0.5" style={{ animation: "pulse 2s ease-in-out infinite" }}/>
        <circle cx="100" cy="120" r="2" fill="#14FFEC" opacity="0.5" style={{ animation: "pulse 2s ease-in-out infinite 0.5s" }}/>
        <circle cx="150" cy="115" r="2" fill="#14FFEC" opacity="0.5" style={{ animation: "pulse 2s ease-in-out infinite 1s" }}/>
        <line x1="120" y1="85" x2="120" y2="148" stroke="#0D7377" strokeWidth="0.8" strokeOpacity="0.3"/>
        <path d="M60 100 Q55 120 58 145" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5"/>
        <path d="M180 100 Q185 120 182 145" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5"/>

        <rect x="106" y="130" width="28" height="22" rx="6" fill="url(#faceGrad)"/>
        <path d="M90 138 Q120 148 150 138" stroke="#212121" strokeWidth="3" strokeLinecap="round" fill="none"/>
        <ellipse cx="120" cy="104" rx="52" ry="50" fill="url(#faceGrad)"/>
        <path d="M72 108 Q72 145 120 148 Q168 145 168 108 Z" fill="#212121"/>
        <path d="M78 110 Q78 142 120 145 Q162 142 162 110 Z" fill="#2a2a2a" opacity="0.9"/>
        <path d="M80 118 Q120 122 160 118" stroke="#323232" strokeWidth="1" strokeOpacity="0.8" fill="none"/>
        <path d="M78 126 Q120 130 162 126" stroke="#323232" strokeWidth="1" strokeOpacity="0.8" fill="none"/>
        <path d="M79 134 Q120 138 161 134" stroke="#323232" strokeWidth="1" strokeOpacity="0.8" fill="none"/>
        <path d="M72 108 Q72 145 120 148 Q168 145 168 108" fill="none" stroke="#0D7377" strokeWidth="0.8" strokeOpacity="0.5"/>
        <path d="M93 84 Q104 79 115 83" stroke="#0D7377" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
        <path d="M125 83 Q136 79 147 84" stroke="#0D7377" strokeWidth="2.5" strokeLinecap="round" fill="none"/>

        <g style={{ animation: "blinkEyes 4.5s ease-in-out infinite", transformOrigin: "120px 99px" }}>
          <ellipse cx="104" cy="98" rx="11" ry="9" fill="#daf5f4"/>
          <ellipse cx="136" cy="98" rx="11" ry="9" fill="#daf5f4"/>
          <circle cx="105" cy="99" r="6.5" fill="#0D7377"/>
          <circle cx="137" cy="99" r="6.5" fill="#0D7377"/>
          <circle cx="106" cy="100" r="3.5" fill="#0a1a1a"/>
          <circle cx="138" cy="100" r="3.5" fill="#0a1a1a"/>
          <circle cx="108" cy="97" r="2" fill="#14FFEC" opacity="0.9"/>
          <circle cx="140" cy="97" r="2" fill="#14FFEC" opacity="0.9"/>
          <ellipse cx="104" cy="98" rx="13" ry="11" fill="none" stroke="#14FFEC" strokeWidth="0.7" strokeOpacity="0.45" strokeDasharray="3 2"/>
          <ellipse cx="136" cy="98" rx="13" ry="11" fill="none" stroke="#14FFEC" strokeWidth="0.7" strokeOpacity="0.45" strokeDasharray="3 2"/>
        </g>

        <ellipse cx="68" cy="102" rx="8" ry="11" fill="url(#faceGrad)"/>
        <ellipse cx="172" cy="102" rx="8" ry="11" fill="url(#faceGrad)"/>
        <path d="M72 88 Q70 52 120 46 Q170 52 168 88" fill="url(#hairGrad)"/>
        <ellipse cx="120" cy="50" rx="32" ry="16" fill="url(#hairGrad)"/>
        <path d="M55 95 Q48 60 68 48 Q90 30 120 28 Q150 30 172 48 Q192 60 185 95" fill="#212121" opacity="0.75"/>
        <path d="M58 95 Q50 62 70 50 Q92 32 120 30 Q148 32 170 50 Q190 62 182 95" fill="none" stroke="#0D7377" strokeWidth="1.2" strokeOpacity="0.6"/>
        <path d="M62 92 Q55 68 74 52 Q94 36 120 34" fill="none" stroke="#14FFEC" strokeWidth="0.5" strokeOpacity="0.2"/>
        <path d="M52 105 Q40 115 36 130 Q32 142 40 148" stroke="#323232" strokeWidth="18" strokeLinecap="round" fill="none"/>
        <path d="M188 105 Q200 115 204 130 Q208 142 200 148" stroke="#323232" strokeWidth="18" strokeLinecap="round" fill="none"/>
        <path d="M50 108 Q39 118 36 133" stroke="#212121" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6"/>
        <path d="M190 108 Q201 118 204 133" stroke="#212121" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6"/>
        <ellipse cx="40" cy="148" rx="9" ry="7" fill="url(#faceGrad)"/>
        <ellipse cx="200" cy="148" rx="9" ry="7" fill="url(#faceGrad)"/>
      </svg>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-7 sm:pt-36 sm:pb-10">
      <style>{`
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-13px); } }
        @keyframes typeLeft { 0%,100% { transform: rotate(-8deg) translateY(0); } 50% { transform: rotate(-8deg) translateY(-6px); } }
        @keyframes typeRight { 0%,100% { transform: rotate(8deg) translateY(0); } 50% { transform: rotate(8deg) translateY(-6px); } }
        @keyframes blinkEyes { 0%,88%,100% { transform: scaleY(1); } 93% { transform: scaleY(0.06); } }
        @keyframes screenPulse { 0%,100% { opacity: 0.7; } 50% { opacity: 1; } }
        @keyframes pulse { 0%,100%{ opacity:0.3; } 50%{ opacity:0.9; } }
      `}</style>
      <div className="absolute inset-0 grid-bg" aria-hidden />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "var(--grad-hero)" }} aria-hidden />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full opacity-40 blur-3xl" style={{ background: "var(--grad-glow)" }} aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1 text-center lg:text-left"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
              I build{" "}
              <span className="text-gradient">fast, clean web apps</span>{" "}
              people actually enjoy using.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0">
              I'm a freelance web developer specializing in frontend & backend — turning your ideas into polished, production-ready products.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center lg:justify-start justify-center gap-3">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="group inline-flex items-center gap-2 rounded-xl bg-highlight px-6 py-3 text-sm font-semibold text-highlight-foreground transition-all hover:-translate-y-0.5 hover:shadow-[0_0_32px_-6px_oklch(0.92_0.16_185/0.7)]"
              >
                Let's Work Together
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
              </a>
            </div>
          </motion.div>

          {/* Right: hacker animation */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 flex justify-center items-center"
          >
            <HackerAnimation />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
