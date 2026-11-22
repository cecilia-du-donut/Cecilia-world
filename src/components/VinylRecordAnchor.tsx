import React from 'react';

interface VinylRecordAnchorProps {
  spinRef?: React.RefObject<HTMLDivElement | null>;
}

export const VinylRecordAnchor: React.FC<VinylRecordAnchorProps> = ({ spinRef }) => {
  // Dense concentric pressed vinyl groove radii
  const grooveRadii = [
    194, 190, 186, 182, 178, 174, 170, 166, 162, 158,
    154, 150, 145, 141, 137, 133, 129, 125, 121, 117,
    112, 108, 104, 100, 96, 92, 88, 84,
  ];
  const trackGaps = [164, 135, 110, 86];

  return (
    <div className="cw-vinyl-disc" aria-hidden="true">
      <div ref={spinRef} className="cw-vinyl-disc__spin">
        <svg viewBox="0 0 400 400" className="cw-vinyl-disc__svg">
          <defs>
            <path id="cw-vinyl-label-arc-top" d="M 148,200 A 52,52 0 1,1 252,200" />
            <path id="cw-vinyl-label-arc-bot" d="M 252,200 A 52,52 0 1,1 148,200" />
          </defs>

          {/* Outer Pressed Vinyl Lip & Matte Obsidian Body */}
          <circle cx="200" cy="200" r="198" fill="#0F0D0E" />
          <circle cx="200" cy="200" r="196.5" fill="none" stroke="#302B2D" strokeWidth="1.4" />
          <circle cx="200" cy="200" r="192" fill="#141213" />

          {/* Concentric Micro-Grooves */}
          {grooveRadii.map((r) => (
            <circle
              key={r}
              cx="200"
              cy="200"
              r={r}
              fill="none"
              stroke="#2C2729"
              strokeWidth="0.7"
              strokeOpacity="0.85"
            />
          ))}
          {trackGaps.map((r) => (
            <circle
              key={r}
              cx="200"
              cy="200"
              r={r}
              fill="none"
              stroke="#070607"
              strokeWidth="2.1"
            />
          ))}

          {/* Rotating Groove Specular Arcs so continuous turntable motion is clearly visible */}
          <g fill="none" strokeLinecap="round">
            <path d="M 200 18 A 182 182 0 0 1 328 72" stroke="#3D3639" strokeWidth="1.4" strokeOpacity="0.52" />
            <path d="M 200 382 A 182 182 0 0 1 72 328" stroke="#3D3639" strokeWidth="1.4" strokeOpacity="0.46" />
            <path d="M 60 156 A 146 146 0 0 1 142 66" stroke="#4A4145" strokeWidth="1.2" strokeOpacity="0.44" />
            <path d="M 340 244 A 146 146 0 0 1 258 334" stroke="#4A4145" strokeWidth="1.2" strokeOpacity="0.4" />
            <path d="M 102 222 A 100 100 0 0 1 138 122" stroke="#4E4449" strokeWidth="1.1" strokeOpacity="0.45" />
            <path d="M 298 178 A 100 100 0 0 1 262 278" stroke="#4E4449" strokeWidth="1.1" strokeOpacity="0.42" />
          </g>

          {/* Inner Run-out Glossy Black Lead-out Margin */}
          <circle cx="200" cy="200" r="78" fill="#0B090A" />
          <circle cx="200" cy="200" r="74" fill="none" stroke="#221E20" strokeWidth="0.9" />

          {/* Signature Glossy Bubblegum Pink Center Vinyl Label (#F261A6) */}
          <circle cx="200" cy="200" r="64" fill="#F261A6" />
          <circle cx="200" cy="200" r="62" fill="none" stroke="#F9A8D0" strokeOpacity="0.6" strokeWidth="1.2" />

          {/* Rotating Center Label Markings */}
          <text
            fill="#481A34"
            fillOpacity="0.72"
            fontFamily="Space Mono, monospace"
            fontSize="6.4"
            fontWeight="700"
            letterSpacing="1.8"
          >
            <textPath href="#cw-vinyl-label-arc-top" startOffset="50%" textAnchor="middle">
              CECILIA&apos;S WORLD · SIDE A
            </textPath>
          </text>
          <text
            fill="#481A34"
            fillOpacity="0.66"
            fontFamily="Space Mono, monospace"
            fontSize="6"
            fontWeight="700"
            letterSpacing="1.6"
          >
            <textPath href="#cw-vinyl-label-arc-bot" startOffset="50%" textAnchor="middle">
              33⅓ RPM · ARCHIVE LP
            </textPath>
          </text>
          <circle cx="155" cy="200" r="2.2" fill="#481A34" fillOpacity="0.58" />
          <circle cx="245" cy="200" r="2.2" fill="#481A34" fillOpacity="0.58" />

          {/* Subtle Raised Vinyl Pressing Ring on Pink Label */}
          <circle cx="200" cy="200" r="28" fill="none" stroke="#A6346C" strokeOpacity="0.4" strokeWidth="1.2" />
          <circle cx="200" cy="200" r="27" fill="none" stroke="#FFD6EB" strokeOpacity="0.7" strokeWidth="1" />

          {/* Center Spindle Cut-Out */}
          <circle cx="200" cy="200" r="6.8" fill="#FAF59E" stroke="#3A1524" strokeWidth="1.2" />
        </svg>
      </div>

      {/* Stationary Specular Studio Reflection Wedges Across Grooves & Pink Label */}
      <svg viewBox="0 0 400 400" className="cw-vinyl-disc__reflection">
        <defs>
          <clipPath id="giant-vinyl-clip">
            <circle cx="200" cy="200" r="196" />
          </clipPath>
        </defs>
        <g clipPath="url(#giant-vinyl-clip)">
          <polygon points="200,200 18,32 82,4" fill="#FFFFFF" fillOpacity="0.11" />
          <polygon points="200,200 382,368 318,396" fill="#FFFFFF" fillOpacity="0.09" />
          <polygon points="200,200 356,74 388,128" fill="#FFFFFF" fillOpacity="0.07" />
          <polygon points="200,200 44,326 12,272" fill="#FFFFFF" fillOpacity="0.06" />
        </g>
      </svg>
    </div>
  );
};
