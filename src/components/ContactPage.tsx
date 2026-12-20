import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy, Mail, MapPin, Sparkles } from 'lucide-react';
import './ContactPage.css';

interface ContactPageProps {
  onNavigate: (target: string) => void;
}

const CONTACT_EMAIL = 'Cecilia.Du.Official@gmail.com';
const CONTACT_LINKEDIN = 'https://www.linkedin.com/in/cecilia-du-9830413ab';
const CONTACT_LINKEDIN_DISPLAY = 'linkedin.com/in/cecilia-du-9830413ab';

const FLIP_PHONE_WINDOW_SRC = '/assets/aistudio/flip-phone-window.png';
const PHONE_PORTRAIT_SRC =
  '/assets/aistudio/Facetune_12-09-2019-02-04-20_2_77477735.JPG';

/* Safe boundary sitting strictly inside the opaque molded black inner bezel (behind flip-phone-window.png) */
const PHONE_LCD_INNER_CLIP_PATH =
  'M 262,130 L 538,166 L 500,444 L 226,408 Z';

/* Exact visible LCD clickable area aligned with the punched-out window in 690x1153 space */
const PHONE_LCD_HIT_PATH =
  'M 292,140 L 508,169 Q 528,172 525,193 L 494,414 Q 491,436 469,433 L 258,404 Q 237,401 240,380 L 269,161 Q 272,137 292,140 Z';

/* Glossy 3D Pink Plastic Star accent */
const GlossyPinkStar3D: React.FC<{
  idSuffix: string;
  className?: string;
  style?: React.CSSProperties;
}> = ({ idSuffix, className, style }) => (
  <svg viewBox="0 0 120 120" className={className} style={style} aria-hidden="true">
    <defs>
      <radialGradient id={`starGrad-${idSuffix}`} cx="38%" cy="32%" r="68%">
        <stop offset="0%" stopColor="#FFF5FB" />
        <stop offset="28%" stopColor="#FF9AD8" />
        <stop offset="72%" stopColor="#F43AA4" />
        <stop offset="100%" stopColor="#B81674" />
      </radialGradient>
    </defs>
    <path
      d="M60 10 L73.5 39.5 L106 43.5 L81.8 65.5 L88.2 98 L60 82 L31.8 98 L38.2 65.5 L14 43.5 L46.5 39.5 Z"
      fill="#FAF7FB"
      stroke="#FAF7FB"
      strokeWidth="12"
      strokeLinejoin="round"
    />
    <path
      d="M60 14 L72.5 41 L102 44.6 L79.8 64.6 L85.6 94 L60 79.4 L34.4 94 L40.2 64.6 L18 44.6 L47.5 41 Z"
      fill={`url(#starGrad-${idSuffix})`}
      stroke="#FF6DC6"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <ellipse
      cx="49"
      cy="46"
      rx="10"
      ry="5"
      transform="rotate(-24 49 46)"
      fill="#FFFFFF"
      opacity="0.72"
    />
  </svg>
);

/* Glossy metallic silver chrome heart sticker accent */
const ChromeHeartAccent: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 64 60" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="chromeHeartGrad" x1="15%" y1="10%" x2="85%" y2="90%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="35%" stopColor="#D6E2F5" />
        <stop offset="68%" stopColor="#7C8FA8" />
        <stop offset="100%" stopColor="#F4F8FF" />
      </linearGradient>
    </defs>
    <path
      d="M32 54 C14 41 4 30 4 18 C4 9 11 4 19 4 C25 4 29 8 32 13 C35 8 39 4 45 4 C53 4 60 9 60 18 C60 30 50 41 32 54 Z"
      fill="#FFFFFF"
      stroke="#FFFFFF"
      strokeWidth="6"
      strokeLinejoin="round"
    />
    <path
      d="M32 51 C16 39 7 29 7 18 C7 11 13 7 19 7 C25 7 29 11 32 16 C35 11 39 7 45 7 C51 7 57 11 57 18 C57 29 48 39 32 51 Z"
      fill="url(#chromeHeartGrad)"
      stroke="#4E607D"
      strokeWidth="1.8"
    />
    <ellipse
      cx="18"
      cy="17"
      rx="5.5"
      ry="2.6"
      transform="rotate(-28 18 17)"
      fill="#FFFFFF"
      opacity="0.88"
    />
  </svg>
);

const SparkleFlare: React.FC<{ className?: string; style?: React.CSSProperties }> = ({
  className,
  style,
}) => (
  <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
    <path
      d="M32 2 C34 22 42 30 62 32 C42 34 34 42 32 62 C30 42 22 34 2 32 C22 30 30 22 32 2 Z"
      fill="#FFFFFF"
    />
    <circle cx="32" cy="32" r="5" fill="#FF8CD2" opacity="0.85" />
  </svg>
);

type PhoneScreenView = 'photo' | 'inbox';

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [screenView, setScreenView] = useState<PhoneScreenView>('photo');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      }
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored silently if clipboard API is unavailable
    }
  };

  const cycleScreenView = () => {
    setScreenView((prev) => (prev === 'photo' ? 'inbox' : 'photo'));
  };

  return (
    <div className="cw-contact-page">
      {/* Early-2000s tactile cobalt magazine grain */}
      <div className="cw-contact-print-grain" aria-hidden="true" />
      <svg className="cw-contact-film-noise" width="100%" height="100%" aria-hidden="true">
        <filter id="cwY2kPaperNoise">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#cwY2kPaperNoise)" />
      </svg>

      {/* Contrast scrim beneath global fixed Header */}
      <div className="cw-contact-header-scrim" aria-hidden="true" />

      <div className="cw-contact-shell">
        {/* Top Utility Navigation */}
        <div className="cw-contact-topbar">
          <button
            type="button"
            onClick={() => onNavigate('/?bag=open')}
            className="cw-y2k-chrome-btn"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to My Bag</span>
          </button>

          <span className="cw-y2k-issue-tag">
            06 / 06 · FINAL ISSUE · CONTACT DESK
          </span>
        </div>

        {/* ======================================================
            MAIN STAGE — Y2K BUBBLE SLOGAN + RHINESTONE FLIP PHONE
           ====================================================== */}
        <section className="cw-contact-stage" aria-labelledby="contact-slogan">
          {/* Left Column: Slogan + Confirmed Y2K Contact Tags */}
          <div className="cw-contact-copy-col">
            <h1 id="contact-slogan" className="cw-y2k-slogan">
              <span className="cw-y2k-bubble-line cw-y2k-bubble-line--1">just a girl</span>
              <span className="cw-y2k-bubble-line cw-y2k-bubble-line--2">with</span>
              <span className="cw-y2k-bubble-line cw-y2k-bubble-line--3">ideas.</span>
            </h1>

            <p className="cw-y2k-subline">
              Open to brand content, social media and creator partnership roles in Barcelona, remote Europe and London.
            </p>

            {/* Interactive Y2K Contact Tags */}
            <div className="cw-contact-links-stack">
              {/* Email */}
              <div className="cw-y2k-contact-tag cw-y2k-contact-tag--pink">
                <div className="cw-y2k-tag-left">
                  <span className="cw-y2k-tag-kicker inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" />
                    DIRECT EMAIL
                  </span>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="cw-y2k-tag-value">
                    {CONTACT_EMAIL}
                  </a>
                </div>

                <div className="cw-y2k-tag-actions">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="cw-y2k-mini-pill-btn"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="cw-y2k-mini-pill-btn"
                    aria-label="Send email to Cecilia Du"
                  >
                    <span>Send Email</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="cw-y2k-contact-tag">
                <div className="cw-y2k-tag-left">
                  <span className="cw-y2k-tag-kicker inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#EB1486]" />
                    LINKEDIN PROFILE
                  </span>
                  <a
                    href={CONTACT_LINKEDIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cw-y2k-tag-value"
                  >
                    {CONTACT_LINKEDIN_DISPLAY}
                  </a>
                </div>

                <div className="cw-y2k-tag-actions">
                  <a
                    href={CONTACT_LINKEDIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cw-y2k-mini-pill-btn"
                  >
                    <span>View Profile</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            <div className="cw-y2k-meta-line">
              <MapPin className="w-3.5 h-3.5 text-[#FFB5E2]" />
              <span>BARCELONA, SPAIN · REMOTE EUROPE · LONDON</span>
            </div>
          </div>

          {/* Right Column: Real Rhinestone Y2K Flip Phone with Frame Layered Over Screen */}
          <div className="cw-phone-stage">
            <GlossyPinkStar3D
              idSuffix="lg"
              className="cw-y2k-star-3d cw-y2k-star-3d--lg"
              style={{ '--star-rot': '-14deg' } as React.CSSProperties}
            />
            <GlossyPinkStar3D
              idSuffix="md"
              className="cw-y2k-star-3d cw-y2k-star-3d--md"
              style={{ '--star-rot': '18deg' } as React.CSSProperties}
            />
            <GlossyPinkStar3D
              idSuffix="sm"
              className="cw-y2k-star-3d cw-y2k-star-3d--sm"
              style={{ '--star-rot': '-10deg' } as React.CSSProperties}
            />

            <ChromeHeartAccent className="cw-y2k-chrome-heart" />

            <SparkleFlare
              className="cw-y2k-sparkle"
              style={{ top: '34%', left: '6%', width: '28px', height: '28px' }}
            />
            <SparkleFlare
              className="cw-y2k-sparkle"
              style={{
                top: '10%',
                right: '13%',
                width: '24px',
                height: '24px',
                animationDelay: '1.1s',
              }}
            />

            <div
              className="cw-flip-photo-shell"
              role="region"
              aria-label="Interactive Y2K Rhinestone Flip Phone"
            >
              {/* Display content sits physically BEHIND the true rhinestone bezel cutout */}
              <svg
                viewBox="0 0 690 1153"
                className="cw-flip-composite-svg"
                role="img"
                aria-label="Rhinestone studded pink and silver Y2K flip phone displaying Cecilia Du portrait"
              >
                <defs>
                  <clipPath id="cw-phone-lcd-clip">
                    <path d={PHONE_LCD_INNER_CLIP_PATH} />
                  </clipPath>

                  <linearGradient id="cw-lcd-glass-glare" x1="12%" y1="0%" x2="88%" y2="92%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.24" />
                    <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.05" />
                    <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0" />
                    <stop offset="100%" stopColor="#140610" stopOpacity="0.18" />
                  </linearGradient>

                  <radialGradient id="cw-lcd-recess-vignette" cx="50%" cy="50%" r="58%">
                    <stop offset="68%" stopColor="#090307" stopOpacity="0" />
                    <stop offset="100%" stopColor="#090307" stopOpacity="0.52" />
                  </radialGradient>
                </defs>

                {/* Layer 1 (Back): Recessed LCD Display seated strictly behind phone bezel */}
                <g clipPath="url(#cw-phone-lcd-clip)">
                  {/* Dark screen cavity backing so zero blue shows under rounded LCD corners */}
                  <path d={PHONE_LCD_INNER_CLIP_PATH} fill="#140b12" />

                  {screenView === 'photo' ? (
                    <>
                      {/* Original Portrait Image — unretouched, tilted & framed so face + red gloves center inside LCD */}
                      <image
                        href={PHONE_PORTRAIT_SRC}
                        x="235"
                        y="74"
                        width="296"
                        height="444"
                        preserveAspectRatio="xMidYMid slice"
                        transform="rotate(7.8 383 288)"
                      />

                      {/* Subtle physical LCD recess shadow + diagonal glass reflection */}
                      <path d={PHONE_LCD_INNER_CLIP_PATH} fill="url(#cw-lcd-recess-vignette)" />
                      <path d={PHONE_LCD_INNER_CLIP_PATH} fill="url(#cw-lcd-glass-glare)" />

                      {/* Subtle Native Top LCD Signal Bars & Battery HUD aligned with screen tilt */}
                      <g transform="rotate(7.8 383 288)" opacity="0.9">
                        <rect x="276" y="172" width="3.5" height="5" fill="#FFFFFF" />
                        <rect x="281.5" y="169" width="3.5" height="8" fill="#FFFFFF" />
                        <rect x="287" y="165.5" width="3.5" height="11.5" fill="#FFFFFF" />
                        <rect x="292.5" y="162" width="3.5" height="15" fill="#FFFFFF" />
                        <rect
                          x="466"
                          y="164"
                          width="24"
                          height="11"
                          rx="2"
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="1.8"
                        />
                        <rect x="490" y="167" width="2.5" height="5" fill="#FFFFFF" />
                        <rect x="468.5" y="166.5" width="17" height="6" fill="#FFFFFF" />
                      </g>
                    </>
                  ) : (
                    <foreignObject x="236" y="142" width="292" height="292">
                      <div className="cw-flip-inbox-fo">
                        <div className="flex items-center justify-between font-['Space_Mono'] text-[12px] font-bold">
                          <span>★ INBOX</span>
                          <button
                            type="button"
                            onClick={() => setScreenView('photo')}
                            className="underline cursor-pointer"
                          >
                            PHOTO
                          </button>
                        </div>
                        <a href={`mailto:${CONTACT_EMAIL}`} className="cw-flip-inbox-pill">
                          ✉ {CONTACT_EMAIL}
                        </a>
                        <a
                          href={CONTACT_LINKEDIN}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cw-flip-inbox-pill"
                        >
                          ↗ LINKEDIN PROFILE
                        </a>
                      </div>
                    </foreignObject>
                  )}
                </g>

                {/* Layer 2 (Front): Real Rhinestone Flip Phone Frame with transparent LCD window */}
                <image
                  href={FLIP_PHONE_WINDOW_SRC}
                  x="0"
                  y="0"
                  width="690"
                  height="1153"
                  style={{ pointerEvents: 'none' }}
                />

                {/* Clickable Screen Hotspot in exact visible LCD coordinates */}
                {screenView !== 'inbox' && (
                  <path
                    d={PHONE_LCD_HIT_PATH}
                    fill="transparent"
                    style={{ cursor: 'pointer' }}
                    onClick={cycleScreenView}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        cycleScreenView();
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label="Tap phone screen to view direct Email and LinkedIn links"
                  />
                )}
              </svg>

              {/* Subtle hardware key shortcuts over phone keypad */}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="cw-flip-keypad-hotspot-mail"
                aria-label="Send Email from flip phone left key"
                title="Send Email"
              />
              <button
                type="button"
                onClick={cycleScreenView}
                className="cw-flip-keypad-hotspot-ok"
                aria-label="Switch flip phone display via center heart button"
                title="Switch Screen"
              />
              <a
                href={CONTACT_LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="cw-flip-keypad-hotspot-linkedin"
                aria-label="Open LinkedIn from flip phone right key"
                title="Open LinkedIn"
              />
            </div>

            {/* Clean Y2K screen switcher controls */}
            <div className="cw-phone-mode-bar" role="group" aria-label="Flip phone screen mode">
              <button
                type="button"
                onClick={() => setScreenView('photo')}
                className={`cw-phone-mode-btn ${
                  screenView === 'photo' ? 'cw-phone-mode-btn--active' : ''
                }`}
              >
                Screen 01 · Portrait
              </button>
              <button
                type="button"
                onClick={() => setScreenView('inbox')}
                className={`cw-phone-mode-btn ${
                  screenView === 'inbox' ? 'cw-phone-mode-btn--active' : ''
                }`}
              >
                Screen 02 · Contact
              </button>
            </div>
          </div>
        </section>

        {/* ======================================================
            PAGE FINALE FOOTER
           ====================================================== */}
        <footer className="cw-contact-finale" aria-label="Closing message">
          <h2 className="cw-contact-finale-title">
            LET&apos;S MAKE SOMETHING COOL.
          </h2>
          <p className="cw-contact-finale-sub">
            Thanks for visiting Cecilia&apos;s World.
          </p>

          <div className="cw-contact-finale-nav">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="cw-y2k-chrome-btn"
            >
              <span>Return Home</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/?bag=open')}
              className="cw-y2k-chrome-btn"
            >
              <span>Open My Bag</span>
            </button>
            <a href={`mailto:${CONTACT_EMAIL}`} className="cw-y2k-chrome-btn">
              <Mail className="w-3.5 h-3.5" />
              <span>Email Cecilia</span>
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
};
