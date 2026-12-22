import { useId } from "react";
import type { Service } from "@/data/content";
import { cx } from "@/lib/utils";

// Target [A-03] owner-supplied conceptual render paths:
// seo -> /images/services/seo.webp
// social-media -> /images/services/social-media.webp
// personal-branding -> /images/services/personal-branding.webp
// google-business -> /images/services/google-business.webp
// video-production -> /images/services/video-production.webp

function SeoStrataVisual({ uid }: { uid: string }) {
  const beamId = `${uid}-seo-beam`;
  const glassId = `${uid}-seo-glass`;
  const frontId = `${uid}-seo-front`;

  const strata = [
    { x: 146, y: 318, w: 68, h: 90, bevel: 18, rise: 10, opacity: 0.16, rim: 0.45 },
    { x: 242, y: 274, w: 72, h: 134, bevel: 20, rise: 11, opacity: 0.2, rim: 0.52 },
    { x: 342, y: 224, w: 76, h: 184, bevel: 22, rise: 12, opacity: 0.24, rim: 0.62 },
    { x: 446, y: 164, w: 80, h: 244, bevel: 24, rise: 13, opacity: 0.3, rim: 0.72 },
    { x: 554, y: 100, w: 86, h: 308, bevel: 26, rise: 14, opacity: 0.36, rim: 0.85 },
  ];

  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      className="relative h-full w-full"
    >
      <defs>
        <linearGradient id={beamId} x1="597" y1="45" x2="597" y2="410" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6EA8FF" stopOpacity="0.24" />
          <stop offset="55%" stopColor="#286BEE" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#081A2B" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={glassId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6EA8FF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#286BEE" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id={frontId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#143252" />
          <stop offset="100%" stopColor="#081A2B" />
        </linearGradient>
      </defs>

      {/* Focused cobalt shaft behind summit monolith */}
      <polygon points="528,40 676,40 650,410 544,410" fill={`url(#${beamId})`} />

      {/* Subtle calibrated datum lines */}
      <line x1="118" y1="408" x2="682" y2="408" stroke="rgba(217,224,232,0.18)" strokeWidth="1" />
      <line x1="118" y1="330" x2="682" y2="330" stroke="rgba(217,224,232,0.06)" strokeWidth="1" />
      <line x1="118" y1="240" x2="682" y2="240" stroke="rgba(217,224,232,0.06)" strokeWidth="1" />
      <line x1="118" y1="150" x2="682" y2="150" stroke="rgba(217,224,232,0.06)" strokeWidth="1" />

      {strata.map((bar, idx) => {
        const rightEdge = bar.x + bar.w;
        const farEdge = rightEdge + bar.bevel;
        const topBack = bar.y - bar.rise;
        const baseY = bar.y + bar.h;
        return (
          <g key={idx}>
            {/* Top slanted glass plane */}
            <polygon
              points={`${bar.x},${bar.y} ${bar.x + bar.bevel},${topBack} ${farEdge},${topBack} ${rightEdge},${bar.y}`}
              fill="#286BEE"
              fillOpacity={bar.opacity}
              stroke="rgba(217,224,232,0.18)"
              strokeWidth="1"
            />
            {/* Front obsidian architectural face */}
            <rect
              x={bar.x}
              y={bar.y}
              width={bar.w}
              height={bar.h}
              fill={`url(#${frontId})`}
              stroke="rgba(217,224,232,0.18)"
              strokeWidth="1"
            />
            {/* Right chamfered cobalt glass return */}
            <polygon
              points={`${rightEdge},${bar.y} ${farEdge},${topBack} ${farEdge},${baseY - bar.rise} ${rightEdge},${baseY}`}
              fill={`url(#${glassId})`}
              stroke="rgba(110,168,255,0.28)"
              strokeWidth="1"
            />
            {/* Warm ivory leading-edge specular highlight */}
            <line
              x1={bar.x}
              y1={bar.y}
              x2={rightEdge}
              y2={bar.y}
              stroke="#F5F2EC"
              strokeOpacity={bar.rim}
              strokeWidth="1.5"
            />
            <line
              x1={rightEdge}
              y1={bar.y}
              x2={farEdge}
              y2={topBack}
              stroke="#F5F2EC"
              strokeOpacity={bar.rim * 0.85}
              strokeWidth="1.25"
            />
          </g>
        );
      })}
    </svg>
  );
}

function SocialPlanesVisual({ uid }: { uid: string }) {
  const ribbonId = `${uid}-social-ribbon`;
  const frontGlassId = `${uid}-social-front`;
  const midGlassId = `${uid}-social-mid`;

  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      className="relative h-full w-full"
    >
      <defs>
        <linearGradient id={ribbonId} x1="150" y1="360" x2="660" y2="130" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#286BEE" stopOpacity="0.06" />
          <stop offset="50%" stopColor="#6EA8FF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#286BEE" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id={midGlassId} x1="190" y1="115" x2="405" y2="385" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#286BEE" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0F2740" stopOpacity="0.82" />
        </linearGradient>
        <linearGradient id={frontGlassId} x1="350" y1="80" x2="525" y2="395" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#133357" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#081A2B" stopOpacity="0.96" />
        </linearGradient>
      </defs>

      {/* Architectural horizon baseline */}
      <line x1="120" y1="252" x2="680" y2="252" stroke="rgba(217,224,232,0.08)" strokeWidth="1" />

      {/* 16:9 Back Landscape Plane */}
      <rect
        x="318"
        y="196"
        width="330"
        height="186"
        rx="14"
        fill="#0F2740"
        fillOpacity="0.86"
        stroke="rgba(217,224,232,0.18)"
        strokeWidth="1"
      />
      <line x1="334" y1="196" x2="628" y2="196" stroke="#F5F2EC" strokeOpacity="0.45" strokeWidth="1.2" />

      {/* 4:5 Middle Editorial Plane */}
      <rect
        x="184"
        y="116"
        width="216"
        height="270"
        rx="16"
        fill={`url(#${midGlassId})`}
        stroke="rgba(110,168,255,0.36)"
        strokeWidth="1"
      />
      <line x1="200" y1="116" x2="384" y2="116" stroke="#F5F2EC" strokeOpacity="0.62" strokeWidth="1.4" />

      {/* Continuous translucent cobalt refraction band linking all three format planes */}
      <polygon points="148,342 668,142 668,216 148,402" fill={`url(#${ribbonId})`} />

      {/* 9:16 Front Vertical Reel Pane */}
      <rect
        x="346"
        y="80"
        width="174"
        height="310"
        rx="18"
        fill={`url(#${frontGlassId})`}
        stroke="rgba(217,224,232,0.28)"
        strokeWidth="1.2"
      />
      {/* Warm ivory leading edge along top & upper-left bevel */}
      <path
        d="M346 150 V98 A18 18 0 0 1 364 80 H492"
        stroke="#F5F2EC"
        strokeOpacity="0.82"
        strokeWidth="1.5"
      />
      {/* Minimal optical crop ticks inside front vertical plane */}
      <path
        d="M368 112 V102 H378 M488 102 H498 V112 M368 358 V368 H378 M488 368 H498 V358"
        stroke="rgba(245,242,236,0.52)"
        strokeWidth="1.25"
        strokeLinecap="square"
      />
      {/* Subtle diagonal glass facet edge */}
      <line x1="346" y1="305" x2="520" y2="236" stroke="rgba(110,168,255,0.35)" strokeWidth="1" />
    </svg>
  );
}

function PersonalBrandingVisual({ uid }: { uid: string }) {
  const outerConeId = `${uid}-pb-outer`;
  const innerConeId = `${uid}-pb-inner`;
  const leftFacetId = `${uid}-pb-left`;
  const rightFacetId = `${uid}-pb-right`;

  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      className="relative h-full w-full"
    >
      <defs>
        <linearGradient id={outerConeId} x1="400" y1="20" x2="400" y2="415" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#286BEE" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#081A2B" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={innerConeId} x1="400" y1="30" x2="400" y2="390" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5F2EC" stopOpacity="0.16" />
          <stop offset="65%" stopColor="#6EA8FF" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#081A2B" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={leftFacetId} x1="340" y1="90" x2="405" y2="375" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#143252" />
          <stop offset="100%" stopColor="#081A2B" />
        </linearGradient>
        <linearGradient id={rightFacetId} x1="405" y1="90" x2="465" y2="375" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#286BEE" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#0F2740" stopOpacity="0.92" />
        </linearGradient>
      </defs>

      {/* Dual-tone top-down spotlight cone */}
      <polygon points="365,16 435,16 610,415 190,415" fill={`url(#${outerConeId})`} />
      <polygon points="384,22 416,22 508,395 292,395" fill={`url(#${innerConeId})`} />

      {/* Elliptical perspective horizon rings */}
      <ellipse cx="400" cy="368" rx="242" ry="46" stroke="rgba(110,168,255,0.22)" strokeWidth="1" />
      <ellipse cx="400" cy="368" rx="154" ry="29" stroke="rgba(245,242,236,0.24)" strokeWidth="1.2" />

      {/* Central monolithic obsidian-and-glass pillar */}
      <polygon
        points="342,102 404,84 404,370 342,354"
        fill={`url(#${leftFacetId})`}
        stroke="rgba(217,224,232,0.18)"
        strokeWidth="1"
      />
      <polygon
        points="404,84 462,106 462,354 404,370"
        fill={`url(#${rightFacetId})`}
        stroke="rgba(110,168,255,0.34)"
        strokeWidth="1"
      />

      {/* Sharp warm ivory leading edge & bevel rim */}
      <line x1="404" y1="84" x2="404" y2="370" stroke="#F5F2EC" strokeOpacity="0.86" strokeWidth="1.6" />
      <path d="M342 102 L404 84 L462 106" stroke="#F5F2EC" strokeOpacity="0.72" strokeWidth="1.3" />
    </svg>
  );
}

function GoogleBusinessVisual({ uid }: { uid: string }) {
  const glowId = `${uid}-gb-glow`;
  const facetRightId = `${uid}-gb-right`;

  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      className="relative h-full w-full"
    >
      <defs>
        <radialGradient id={glowId} cx="400" cy="336" r="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6EA8FF" stopOpacity="0.34" />
          <stop offset="45%" stopColor="#286BEE" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#081A2B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={facetRightId} x1="400" y1="88" x2="478" y2="306" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6EA8FF" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#286BEE" stopOpacity="0.22" />
        </linearGradient>
      </defs>

      {/* Luminous local hub wash */}
      <circle cx="400" cy="336" r="235" fill={`url(#${glowId})`} />

      {/* Perspective meridian/street coordinate grid */}
      <g stroke="rgba(110,168,255,0.16)" strokeWidth="1">
        <line x1="138" y1="398" x2="365" y2="236" />
        <line x1="256" y1="414" x2="386" y2="236" />
        <line x1="544" y1="414" x2="414" y2="236" />
        <line x1="662" y1="398" x2="435" y2="236" />
        <line x1="168" y1="274" x2="632" y2="274" />
        <line x1="140" y1="322" x2="660" y2="322" />
        <line x1="120" y1="372" x2="680" y2="372" />
      </g>

      {/* Concentric range ellipses centered on ground node */}
      <ellipse cx="400" cy="336" rx="212" ry="64" stroke="rgba(110,168,255,0.26)" strokeWidth="1" />
      <ellipse cx="400" cy="336" rx="126" ry="38" stroke="rgba(217,224,232,0.24)" strokeWidth="1.1" />

      {/* Ground anchor node */}
      <circle cx="400" cy="336" r="14" fill="rgba(40,107,238,0.34)" stroke="rgba(110,168,255,0.65)" strokeWidth="1" />
      <circle cx="400" cy="336" r="4.5" fill="#F5F2EC" />

      {/* Faceted crystalline diamond-teardrop prism */}
      <polygon
        points="400,86 322,182 400,312"
        fill="#0F2740"
        fillOpacity="0.94"
        stroke="rgba(217,224,232,0.22)"
        strokeWidth="1"
      />
      <polygon
        points="400,86 478,182 400,312"
        fill={`url(#${facetRightId})`}
        stroke="rgba(110,168,255,0.4)"
        strokeWidth="1"
      />
      {/* Inner recessed facet + focal lens core */}
      <polygon
        points="400,132 362,182 400,248 438,182"
        fill="rgba(8,26,43,0.72)"
        stroke="rgba(245,242,236,0.35)"
        strokeWidth="1"
      />
      <circle cx="400" cy="182" r="12" fill="rgba(110,168,255,0.28)" stroke="#F5F2EC" strokeOpacity="0.82" strokeWidth="1.25" />

      {/* Warm ivory apex specular rim */}
      <path d="M322 182 L400 86 L442 138" stroke="#F5F2EC" strokeOpacity="0.85" strokeWidth="1.5" />
      <line x1="400" y1="86" x2="400" y2="312" stroke="rgba(245,242,236,0.4)" strokeWidth="1" />
    </svg>
  );
}

function VideoProductionVisual({ uid }: { uid: string }) {
  const flareId = `${uid}-vp-flare`;
  const midLensId = `${uid}-vp-mid`;
  const outerHaloId = `${uid}-vp-halo`;

  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      className="relative h-full w-full"
    >
      <defs>
        <linearGradient id={flareId} x1="120" y1="248" x2="680" y2="248" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#286BEE" stopOpacity="0" />
          <stop offset="28%" stopColor="#6EA8FF" stopOpacity="0.72" />
          <stop offset="52%" stopColor="#F5F2EC" stopOpacity="0.95" />
          <stop offset="76%" stopColor="#6EA8FF" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#286BEE" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={midLensId} x1="260" y1="150" x2="430" y2="345" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#286BEE" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#0F2740" stopOpacity="0.88" />
        </linearGradient>
        <radialGradient id={outerHaloId} cx="375" cy="248" r="190" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#286BEE" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#081A2B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft optical ambient wash */}
      <circle cx="375" cy="248" r="185" fill={`url(#${outerHaloId})`} />

      {/* 2.39:1 Anamorphic viewfinder corner reticles */}
      <path
        d="M138 124 V98 H164 M636 98 H662 V124 M138 372 V398 H164 M636 398 H662 V372"
        stroke="rgba(245,242,236,0.34)"
        strokeWidth="1.25"
        strokeLinecap="square"
      />

      {/* Element 1: Rear obsidian optical housing (left-of-center anchor) */}
      <ellipse
        cx="292"
        cy="248"
        rx="114"
        ry="114"
        fill="#0F2740"
        fillOpacity="0.86"
        stroke="rgba(217,224,232,0.2)"
        strokeWidth="1.1"
      />

      {/* Element 2: Middle cobalt-glass lens */}
      <ellipse
        cx="358"
        cy="248"
        rx="82"
        ry="98"
        fill={`url(#${midLensId})`}
        stroke="rgba(110,168,255,0.42)"
        strokeWidth="1.2"
      />

      {/* Element 3: Front anamorphic cylindrical element */}
      <ellipse
        cx="418"
        cy="248"
        rx="48"
        ry="76"
        fill="rgba(8,26,43,0.82)"
        stroke="rgba(217,224,232,0.34)"
        strokeWidth="1.2"
      />
      {/* Specular warm ivory crescent on front optical curvature */}
      <path
        d="M388 190 A46 72 0 0 0 388 306"
        stroke="#F5F2EC"
        strokeOpacity="0.82"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Horizontal anamorphic streak across optical axis */}
      <rect x="140" y="242" width="520" height="12" fill={`url(#${flareId})`} fillOpacity="0.22" />
      <line x1="120" y1="248" x2="680" y2="248" stroke={`url(#${flareId})`} strokeWidth="1.8" />

      {/* Whisper-thin bottom registration hairline */}
      <line x1="138" y1="414" x2="662" y2="414" stroke="rgba(217,224,232,0.16)" strokeWidth="1" />
      <line x1="398" y1="409" x2="398" y2="419" stroke="rgba(245,242,236,0.48)" strokeWidth="1.2" />
    </svg>
  );
}

export function ServiceVisual({
  serviceId,
  className,
}: {
  serviceId: Service["id"];
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");

  return (
    <div className={cx("relative h-full w-full overflow-hidden bg-ink", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 64% at 52% 46%, rgba(40, 107, 238, 0.2), rgba(15, 39, 64, 0.45) 48%, transparent 82%)",
        }}
      />

      {serviceId === "seo" && <SeoStrataVisual uid={uid} />}
      {serviceId === "social-media" && <SocialPlanesVisual uid={uid} />}
      {serviceId === "personal-branding" && <PersonalBrandingVisual uid={uid} />}
      {serviceId === "google-business" && <GoogleBusinessVisual uid={uid} />}
      {serviceId === "video-production" && <VideoProductionVisual uid={uid} />}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent"
      />
    </div>
  );
}
