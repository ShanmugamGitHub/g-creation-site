import type { FrameworkStep, Service } from "@/data/content";

export function ServiceArtwork({ serviceId }: { serviceId: Service["id"] }) {
  switch (serviceId) {
    case "seo":
      return (
        <svg
          viewBox="0 0 420 260"
          fill="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="seo-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1F6FEB" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#1F6FEB" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Subtle grid */}
          <path
            d="M40 50h340M40 100h340M40 150h340M40 200h340"
            stroke="rgba(255,255,255,0.08)"
            strokeDasharray="4 6"
          />
          {/* Organic search area + growth trajectory */}
          <path
            d="M40 195 C100 185, 130 145, 185 135 C235 125, 275 82, 370 52 L370 215 L40 215 Z"
            fill="url(#seo-area)"
          />
          <path
            d="M40 195 C100 185, 130 145, 185 135 C235 125, 275 82, 370 52"
            stroke="#4F95FF"
            strokeWidth="3"
            strokeLinecap="round"
            className="animate-dash-flow"
          />
          {/* Search rank nodes */}
          <circle cx="185" cy="135" r="5" fill="#FFFFFF" />
          <circle cx="280" cy="84" r="5" fill="#FFFFFF" />
          <circle cx="370" cy="52" r="7" fill="#4F95FF" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Floating SERP glass bar */}
          <rect
            x="56"
            y="26"
            width="196"
            height="42"
            rx="12"
            fill="rgba(255,255,255,0.08)"
            stroke="rgba(255,255,255,0.18)"
          />
          <circle cx="78" cy="47" r="7" stroke="#4F95FF" strokeWidth="2" />
          <path d="M83 52l4 4" stroke="#4F95FF" strokeWidth="2" strokeLinecap="round" />
          <rect x="96" y="42" width="96" height="5" rx="2.5" fill="rgba(255,255,255,0.75)" />
          <rect x="96" y="52" width="60" height="4" rx="2" fill="rgba(255,255,255,0.35)" />
        </svg>
      );

    case "social-media":
      return (
        <svg
          viewBox="0 0 420 260"
          fill="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Orbit rings */}
          <circle
            cx="210"
            cy="130"
            r="92"
            stroke="rgba(79,149,255,0.22)"
            strokeDasharray="6 8"
            className="animate-orbit-slow"
          />
          <circle cx="210" cy="130" r="58" stroke="rgba(255,255,255,0.12)" />
          {/* Phone / Reel frame */}
          <rect
            x="162"
            y="42"
            width="96"
            height="176"
            rx="18"
            fill="rgba(8,29,55,0.9)"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="1.5"
          />
          <rect x="174" y="58" width="72" height="104" rx="10" fill="rgba(31,111,235,0.25)" />
          {/* Play icon inside reel */}
          <path d="M202 98l20 12-20 12V98z" fill="#FFFFFF" />
          <rect x="174" y="174" width="52" height="5" rx="2.5" fill="rgba(255,255,255,0.65)" />
          <rect x="174" y="185" width="36" height="4" rx="2" fill="rgba(255,255,255,0.3)" />
          {/* Floating engagement nodes */}
          <g className="animate-float-slow">
            <rect
              x="54"
              y="74"
              width="82"
              height="40"
              rx="12"
              fill="rgba(255,255,255,0.09)"
              stroke="rgba(255,255,255,0.2)"
            />
            <circle cx="74" cy="94" r="7" fill="#4F95FF" />
            <rect x="88" y="89" width="34" height="4" rx="2" fill="#FFFFFF" />
            <rect x="88" y="97" width="22" height="3" rx="1.5" fill="rgba(255,255,255,0.45)" />
          </g>
          <g className="animate-float-slow">
            <rect
              x="284"
              y="142"
              width="84"
              height="40"
              rx="12"
              fill="rgba(255,255,255,0.09)"
              stroke="rgba(255,255,255,0.2)"
            />
            <path d="M304 157l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6-4.5-4 6-1 3-6z" fill="#4F95FF" />
            <rect x="319" y="157" width="36" height="4" rx="2" fill="#FFFFFF" />
            <rect x="319" y="165" width="24" height="3" rx="1.5" fill="rgba(255,255,255,0.45)" />
          </g>
        </svg>
      );

    case "personal-branding":
      return (
        <svg
          viewBox="0 0 420 260"
          fill="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Spotlight beams */}
          <path d="M210 18L105 235h210L210 18z" fill="rgba(31,111,235,0.12)" />
          <circle
            cx="210"
            cy="126"
            r="84"
            stroke="rgba(79,149,255,0.3)"
            strokeDasharray="4 6"
            className="animate-orbit-slow"
          />
          <circle cx="210" cy="126" r="56" stroke="rgba(255,255,255,0.18)" />
          {/* Founder silhouette + authority crown arc */}
          <circle cx="210" cy="102" r="22" fill="rgba(255,255,255,0.9)" />
          <path
            d="M166 172c6-24 24-36 44-36s38 12 44 36"
            stroke="#4F95FF"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Thought leadership quote bars */}
          <rect x="52" y="106" width="66" height="8" rx="4" fill="rgba(255,255,255,0.22)" />
          <rect x="52" y="122" width="46" height="6" rx="3" fill="rgba(79,149,255,0.5)" />
          <rect x="302" y="106" width="66" height="8" rx="4" fill="rgba(255,255,255,0.22)" />
          <rect x="322" y="122" width="46" height="6" rx="3" fill="rgba(79,149,255,0.5)" />
        </svg>
      );

    case "google-business":
      return (
        <svg
          viewBox="0 0 420 260"
          fill="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Abstract street map lines */}
          <path
            d="M35 80l120 35 110-45 120 40M40 175l130-45 105 55 110-40"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="2"
          />
          <path
            d="M155 30v200M265 30v200"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="2"
          />
          {/* Radar circles */}
          <circle cx="210" cy="126" r="72" stroke="rgba(79,149,255,0.28)" strokeDasharray="5 5" />
          <circle cx="210" cy="126" r="42" stroke="rgba(79,149,255,0.45)" />
          {/* Location pin */}
          <path
            d="M210 66c-20 0-36 16-36 36 0 27 36 60 36 60s36-33 36-60c0-20-16-36-36-36z"
            fill="#1F6FEB"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
          <circle cx="210" cy="102" r="11" fill="#FFFFFF" />
          {/* 5-star review badge */}
          <rect
            x="130"
            y="182"
            width="160"
            height="36"
            rx="12"
            fill="rgba(255,255,255,0.1)"
            stroke="rgba(255,255,255,0.2)"
          />
          {[0, 1, 2, 3, 4].map((idx) => (
            <circle key={idx} cx={162 + idx * 24} cy="200" r="5.5" fill="#4F95FF" />
          ))}
        </svg>
      );

    case "video-production":
      return (
        <svg
          viewBox="0 0 420 260"
          fill="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Cinema frame */}
          <rect
            x="64"
            y="42"
            width="292"
            height="148"
            rx="16"
            fill="rgba(255,255,255,0.06)"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.5"
          />
          {/* Viewfinder corner reticles */}
          <path
            d="M84 74V60h14M322 60h14v14M84 158v14h14M322 172h14v-14"
            stroke="#4F95FF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Center play button */}
          <circle cx="210" cy="116" r="28" fill="rgba(31,111,235,0.35)" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M202 103l22 13-22 13v-26z" fill="#FFFFFF" />
          {/* Editing timeline + audio bars */}
          <rect x="64" y="206" width="292" height="20" rx="6" fill="rgba(255,255,255,0.08)" />
          <rect x="92" y="210" width="96" height="12" rx="4" fill="#1F6FEB" />
          <rect x="196" y="210" width="76" height="12" rx="4" fill="#4F95FF" />
          <path d="M168 198v34" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

export function FrameworkStageArtwork({
  stageKey,
}: {
  stageKey: FrameworkStep["key"];
}) {
  switch (stageKey) {
    case "discover":
      return (
        <svg viewBox="0 0 220 140" fill="none" className="h-32 w-full" aria-hidden="true">
          <circle cx="110" cy="70" r="52" stroke="rgba(11,77,163,0.2)" strokeDasharray="5 5" className="animate-orbit-slow" />
          <circle cx="110" cy="70" r="32" stroke="#0B4DA3" strokeWidth="2" />
          <circle cx="110" cy="70" r="8" fill="#1F6FEB" />
          <path d="M133 93l24 24" stroke="#0B4DA3" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case "strategize":
      return (
        <svg viewBox="0 0 220 140" fill="none" className="h-32 w-full" aria-hidden="true">
          <path d="M35 105C70 105 85 40 120 40s45 45 65 45" stroke="#0B4DA3" strokeWidth="3" className="animate-dash-flow" />
          <circle cx="35" cy="105" r="7" fill="#0B4DA3" />
          <circle cx="120" cy="40" r="7" fill="#1F6FEB" />
          <circle cx="185" cy="85" r="7" fill="#0D2A4C" />
        </svg>
      );
    case "create":
      return (
        <svg viewBox="0 0 220 140" fill="none" className="h-32 w-full" aria-hidden="true">
          <rect x="44" y="28" width="84" height="84" rx="14" stroke="#0B4DA3" strokeWidth="2" fill="rgba(11,77,163,0.07)" />
          <rect x="92" y="42" width="84" height="70" rx="14" stroke="#1F6FEB" strokeWidth="2" fill="#FFFFFF" />
          <path d="M126 65l20 12-20 12V65z" fill="#1F6FEB" />
        </svg>
      );
    case "launch":
      return (
        <svg viewBox="0 0 220 140" fill="none" className="h-32 w-full" aria-hidden="true">
          <circle cx="78" cy="70" r="24" stroke="#0B4DA3" strokeWidth="5" />
          <path d="M102 70h78M152 70v18M170 70v24" stroke="#1F6FEB" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case "optimize":
      return (
        <svg viewBox="0 0 220 140" fill="none" className="h-32 w-full" aria-hidden="true">
          <path d="M40 104l42-30 32 16 62-56" stroke="#1F6FEB" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M154 34h22v22" stroke="#0B4DA3" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
