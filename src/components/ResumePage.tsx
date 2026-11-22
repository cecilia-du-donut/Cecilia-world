import React from 'react';
import { ArrowLeft, ArrowUpRight, Download, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import {
  RESUME_EDUCATION,
  RESUME_EXPERIENCE,
  RESUME_HERO,
  RESUME_LANGUAGES,
  RESUME_MILESTONE_STATS,
  RESUME_PDF_FILENAME,
  RESUME_PDF_PATH,
  RESUME_PROFILE,
  RESUME_SKILL_GROUPS,
  type ResumeExperienceItem,
} from '../data/resume';
import './ResumePage.css';

interface ResumePageProps {
  onNavigate: (target: string) => void;
}

interface CutoutLetterSpec {
  char: string;
  variant: 'black' | 'paper' | 'pink' | 'burgundy' | 'cream';
  rotate: number;
}

const RESUME_RANSOM_LETTERS: CutoutLetterSpec[] = [
  { char: 'R', variant: 'black', rotate: -5 },
  { char: 'e', variant: 'paper', rotate: 4 },
  { char: 'S', variant: 'burgundy', rotate: -3 },
  { char: 'U', variant: 'cream', rotate: 5 },
  { char: 'M', variant: 'black', rotate: -4 },
  { char: 'e', variant: 'paper', rotate: 3 },
];

const PushpinGraphic: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 48 48"
    className={className}
    aria-hidden="true"
  >
    <path d="M24 27 L27 45 L21 43 Z" fill="#8C8589" stroke="#171313" strokeWidth="1.5" />
    <ellipse cx="24" cy="18" rx="12" ry="6" fill="#F8F5F0" stroke="#171313" strokeWidth="1.8" />
    <ellipse cx="24" cy="10" rx="8.5" ry="5" fill="#F02783" stroke="#171313" strokeWidth="1.8" />
    <path d="M18 10 L17 17 L31 17 L30 10 Z" fill="#E6DCE2" stroke="#171313" strokeWidth="1.6" />
    <ellipse cx="24" cy="9.5" rx="7.5" ry="3.8" fill="#FFF8E8" stroke="#171313" strokeWidth="1.5" />
  </svg>
);

const PaperclipGraphic: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 42 74"
    className={className}
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M14 18V54C14 61.18 19.82 67 27 67C34.18 67 40 61.18 40 54V14C40 7.92 35.08 3 29 3C22.92 3 18 7.92 18 14V49C18 52.87 21.13 56 25 56C28.87 56 32 52.87 32 49V19"
      stroke="#171313"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
  </svg>
);

function getThemeClass(theme: ResumeExperienceItem['cardTheme']): string {
  switch (theme) {
    case 'crinkled-black':
      return 'cw-cv-paper-crinkled';
    case 'cream-torn':
      return 'cw-cv-paper-ruled';
    case 'paper-white':
      return 'cw-cv-paper-white';
    case 'blush-torn':
      return 'cw-cv-paper-blush';
  }
}

export const ResumePage: React.FC<ResumePageProps> = ({ onNavigate }) => {
  return (
    <div className="cw-cv-page">
      {/* Fixed header contrast scrim */}
      <div className="cw-cv-header-scrim" aria-hidden="true" />
      {/* Punk xerox / halftone ambient layer */}
      <div className="cw-cv-xerox-bg" aria-hidden="true" />

      <div className="cw-cv-shell">
        {/* Top Utility Strip */}
        <div className="cw-cv-topbar">
          <button
            type="button"
            onClick={() => onNavigate('/?bag=open')}
            className="cw-cv-stamp-btn"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to My Bag</span>
          </button>

          <a
            href={RESUME_PDF_PATH}
            download={RESUME_PDF_FILENAME}
            className="cw-cv-stamp-btn cw-cv-stamp-btn--dark"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download CV (PDF)</span>
          </a>
        </div>

        {/* ======================================================
            SECTION 01 — HERO / MEET CECILIA
           ====================================================== */}
        <section className="cw-cv-hero" aria-labelledby="cv-hero-title">
          <div>
            <div className="cw-cv-hero-eyebrow">
              <span>01 · MEET CECILIA</span>
              <span>·</span>
              <span>{RESUME_HERO.eyebrow}</span>
            </div>

            <h1 id="cv-hero-title" className="cw-cv-hero-name">
              <span className="cw-cv-hero-name-first">CECILIA</span>
              <span className="cw-cv-hero-name-last">DU</span>
            </h1>

            {/* Cutout ransom letters spelling RESUME */}
            <div className="cw-cv-resume-cutout cw-cv-cutout-word" aria-label="RESUME">
              {RESUME_RANSOM_LETTERS.map((item, idx) => (
                <span
                  key={`${item.char}-${idx}`}
                  className={`cw-cv-tile cw-cv-tile--${item.variant}`}
                  style={{ transform: `rotate(${item.rotate}deg)` }}
                >
                  {item.char}
                </span>
              ))}
              <span className="cw-cv-hand text-2xl sm:text-3xl text-[#FFF8E8] ml-2 rotate-[-3deg] drop-shadow-[2px_2px_0_#171313]">
                / Curriculum Vitae
              </span>
            </div>

            {/* Positioning lines */}
            <div className="cw-cv-role-strips">
              {RESUME_HERO.positioning.map((line, idx) => {
                const stripStyle =
                  idx === 0
                    ? 'cw-cv-role-strip--dark'
                    : idx === 1
                    ? 'cw-cv-role-strip--cream'
                    : 'cw-cv-role-strip--paper';
                return (
                  <span key={line} className={`cw-cv-role-strip ${stripStyle}`}>
                    {line}
                  </span>
                );
              })}
            </div>

            {/* Handwritten Margin Annotation */}
            <p className="cw-cv-hand text-2xl text-[#FFF8E8] mb-5 drop-shadow-[1px_2px_0_#48182F]">
              ★ Shenzhen · Shanghai · Barcelona — brand storytelling meets hands-on creation ↗
            </p>

            {/* Contacts Stamped Box */}
            <div className="cw-cv-contacts-card">
              <div
                className="cw-cv-tape-strip"
                style={{ top: '-12px', right: '24px', transform: 'rotate(6deg)' }}
                aria-hidden="true"
              />
              {RESUME_HERO.contacts.map((contact) => (
                <div key={contact.id} className="cw-cv-contact-item">
                  <span className="cw-cv-contact-label inline-flex items-center gap-1.5">
                    {contact.id === 'location' && <MapPin className="w-3 h-3" />}
                    {contact.id === 'phone' && <Phone className="w-3 h-3" />}
                    {contact.id === 'email' && <Mail className="w-3 h-3" />}
                    {contact.id === 'linkedin' && <ArrowUpRight className="w-3 h-3" />}
                    {contact.label}
                  </span>
                  {contact.href ? (
                    <a
                      href={contact.href}
                      target={contact.external ? '_blank' : undefined}
                      rel={contact.external ? 'noopener noreferrer' : undefined}
                      className="cw-cv-contact-value"
                    >
                      {contact.value}
                    </a>
                  ) : (
                    <span className="cw-cv-contact-value">{contact.value}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* B&W Halftone Portrait Cutout */}
          <div className="cw-cv-portrait-stage">
            <div className="cw-cv-portrait-backing">
              <img
                src="/assets/stickers/tape-polka.svg"
                alt=""
                className="cw-cv-portrait-tape"
                aria-hidden="true"
              />
              <div className="cw-cv-portrait-circle">
                <img
                  src={RESUME_HERO.portraitSrc}
                  alt={RESUME_HERO.portraitAlt}
                  className="cw-cv-portrait-img"
                />
                <div className="cw-cv-viewfinder" aria-hidden="true" />
              </div>
              <img
                src="/assets/stickers/pink-glitter-star.png"
                alt=""
                className="cw-cv-portrait-star"
                aria-hidden="true"
              />
            </div>

            <div className="cw-cv-portrait-caption">
              Barcelona · Brand &amp; Content Creative
            </div>
          </div>
        </section>

        {/* ======================================================
            SECTION 02 — PROFILE / ABOUT ME
           ====================================================== */}
        <section className="cw-cv-about-section" aria-labelledby="cv-about-heading">
          <div className="cw-cv-about-sheet cw-cv-paper-ruled">
            <div className="cw-cv-binder-holes" aria-hidden="true">
              <span className="cw-cv-binder-hole" />
              <span className="cw-cv-binder-hole" />
              <span className="cw-cv-binder-hole" />
              <span className="cw-cv-binder-hole" />
              <span className="cw-cv-binder-hole" />
            </div>

            <PushpinGraphic className="cw-cv-pushpin" />

            <div className="cw-cv-about-header">
              <h2
                id="cv-about-heading"
                className="cw-cv-cutout-word m-0 text-2xl sm:text-3xl md:text-4xl"
                aria-label="ABOUT ME"
              >
                <span className="cw-cv-tile cw-cv-tile--black mr-1.5" style={{ transform: 'rotate(-5deg)' }}>
                  A
                </span>
                <span className="font-['Anton'] tracking-wide text-[#171313]">BOUT ME</span>
              </h2>
              <span className="cw-cv-section-kicker">{RESUME_PROFILE.kicker}</span>
            </div>

            <p className="cw-cv-about-body">
              Brand and content creative with{' '}
              <span className="cw-cv-highlight-mark">{RESUME_PROFILE.headingLead}</span>{' '}
              across copywriting, brand communication, luxury retail, and digital content. Combines
              strategic thinking with hands-on creative execution—from developing concepts and brand
              stories to scripting, filming, and editing short-form video. Experience spans fashion,
              beauty, lifestyle, local discovery, and independent digital projects, with work across
              China and Barcelona.
            </p>

            <div className="cw-cv-about-footer">
              <span className="cw-cv-hand text-xl sm:text-2xl text-[#48182F]">
                ✎ {RESUME_PROFILE.marginNote}
              </span>
              <span className="font-['Space_Mono'] text-xs font-bold uppercase tracking-widest text-[#48182F]">
                FASHION · BEAUTY · LIFESTYLE · DIGITAL
              </span>
            </div>
          </div>
        </section>

        {/* ======================================================
            SECTION 03 — PROFESSIONAL EXPERIENCE COLLAGE
           ====================================================== */}
        <section className="cw-cv-section" aria-labelledby="cv-exp-heading">
          <div className="cw-cv-section-header">
            <div>
              <span className="cw-cv-section-kicker mb-2.5">
                03 · PROFESSIONAL EXPERIENCE · 2014 – PRESENT
              </span>
              <h2
                id="cv-exp-heading"
                className="cw-cv-cutout-word m-0 text-3xl sm:text-4xl md:text-5xl mt-2"
                aria-label="EXPERIENCE"
              >
                <span className="cw-cv-tile cw-cv-tile--black" style={{ transform: 'rotate(-4deg)' }}>
                  E
                </span>
                <span className="cw-cv-tile cw-cv-tile--cream" style={{ transform: 'rotate(2deg)' }}>
                  X
                </span>
                <span className="cw-cv-tile cw-cv-tile--paper" style={{ transform: 'rotate(-3deg)' }}>
                  P
                </span>
                <span className="font-['Anton'] tracking-wider text-[#FFF8E8] drop-shadow-[3px_3px_0_#171313] ml-1">
                  ERIENCE
                </span>
              </h2>
            </div>

            <p className="cw-cv-hand text-2xl text-[#FFF8E8] m-0 drop-shadow-[1px_2px_0_#171313]">
              Luxury Maison · Agency Copywriting · Creator Lab ↘
            </p>
          </div>

          <div className="cw-cv-exp-grid">
            {RESUME_EXPERIENCE.map((exp, idx) => (
              <article
                key={exp.id}
                className={`cw-cv-exp-card cw-cv-exp-card--${idx} ${getThemeClass(exp.cardTheme)}`}
              >
                {idx === 0 && (
                  <div
                    className="cw-cv-tape-strip"
                    style={{ top: '-14px', left: '28px', transform: 'rotate(-5deg)' }}
                    aria-hidden="true"
                  />
                )}
                {idx === 3 && (
                  <PaperclipGraphic className="w-7 h-12 absolute -top-5 right-5 pointer-events-none" />
                )}

                <div className="cw-cv-exp-top">
                  <div>
                    <h3 className="cw-cv-exp-company">{exp.company}</h3>
                    <p className="cw-cv-exp-role">{exp.role}</p>
                  </div>
                  <div className="cw-cv-exp-meta">
                    <span className="cw-cv-period-tag">{exp.period}</span>
                    <span className="cw-cv-location-label">{exp.location}</span>
                  </div>
                </div>

                {exp.platforms && (
                  <p className="cw-cv-platforms-line">Platforms: {exp.platforms}</p>
                )}

                <ul className="cw-cv-bullets">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>

                {exp.subBullets && exp.subBullets.length > 0 && (
                  <ul className="cw-cv-sub-bullets" aria-label="Selected content milestones">
                    {exp.subBullets.map((sub, sIdx) => (
                      <li key={sIdx}>{sub}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* ======================================================
            SECTION 04 — KEY HIGHLIGHTS
           ====================================================== */}
        <section className="cw-cv-section" aria-labelledby="cv-highlights-heading">
          <div className="cw-cv-section-header">
            <div>
              <span className="cw-cv-section-kicker mb-2.5">
                04 · KEY HIGHLIGHTS
              </span>
              <h2
                id="cv-highlights-heading"
                className="cw-cv-cutout-word m-0 text-3xl sm:text-4xl md:text-5xl mt-2"
                aria-label="KEY HIGHLIGHTS"
              >
                <span className="cw-cv-tile cw-cv-tile--cream" style={{ transform: 'rotate(-3deg)' }}>
                  K
                </span>
                <span className="font-['Anton'] tracking-wider text-[#171313] mr-2">
                  EY
                </span>
                <span className="cw-cv-tile cw-cv-tile--black" style={{ transform: 'rotate(3deg)' }}>
                  H
                </span>
                <span className="font-['Anton'] tracking-wider text-[#FFF8E8] drop-shadow-[3px_3px_0_#171313]">
                  IGHLIGHTS
                </span>
              </h2>
            </div>

            <span className="cw-cv-hand text-2xl text-[#FFF8E8] drop-shadow-[1px_2px_0_#48182F]">
              Real metrics &amp; measurable reach ✦
            </span>
          </div>

          {/* Key Highlight Achievement Tickets */}
          <div className="cw-cv-stats-strip cw-cv-stats-strip--standalone" role="list" aria-label="Key achievement metrics">
            {RESUME_MILESTONE_STATS.map((stat, idx) => (
              <div key={idx} className="cw-cv-stat-ticket" role="listitem">
                <span className="cw-cv-stat-figure">{stat.figure}</span>
                <span className="cw-cv-stat-context">{stat.context}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ======================================================
            SECTION 05 & 06 — EDUCATION & SKILLS / LANGUAGES
           ====================================================== */}
        <section className="cw-cv-edu-skills-grid" aria-label="Education, Skills, and Languages">
          {/* 05 — Education */}
          <div className="cw-cv-edu-sheet cw-cv-paper-white">
            <div className="cw-cv-binder-holes-right" aria-hidden="true">
              <span className="cw-cv-binder-hole" />
              <span className="cw-cv-binder-hole" />
              <span className="cw-cv-binder-hole" />
              <span className="cw-cv-binder-hole" />
            </div>

            <div
              className="cw-cv-tape-strip"
              style={{ top: '-12px', left: '22px', transform: 'rotate(-4deg)' }}
              aria-hidden="true"
            />

            <span className="cw-cv-section-kicker mb-3">{RESUME_EDUCATION.kicker}</span>

            <h2
              className="cw-cv-cutout-word m-0 text-2xl sm:text-3xl mt-1"
              aria-label="EDUCATION"
            >
              <span className="cw-cv-tile cw-cv-tile--black mr-1" style={{ transform: 'rotate(-5deg)' }}>
                e
              </span>
              <span className="font-['Anton'] tracking-wide text-[#171313]">DUCATION</span>
            </h2>

            <h3 className="cw-cv-edu-degree">{RESUME_EDUCATION.degree}</h3>
            <p className="cw-cv-edu-focus">{RESUME_EDUCATION.focus}</p>
            <p className="cw-cv-edu-school">{RESUME_EDUCATION.school}</p>

            <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
              <span className="cw-cv-edu-year">CLASS OF {RESUME_EDUCATION.year}</span>
              <span className="cw-cv-hand text-xl text-[#48182F]">
                ✎ {RESUME_EDUCATION.marginNote}
              </span>
            </div>
          </div>

          {/* 06 — Skills & Languages */}
          <div className="cw-cv-skills-sheet cw-cv-paper-white">
            <div className="cw-cv-binder-holes-left" aria-hidden="true">
              <span className="cw-cv-binder-hole" />
              <span className="cw-cv-binder-hole" />
              <span className="cw-cv-binder-hole" />
              <span className="cw-cv-binder-hole" />
              <span className="cw-cv-binder-hole" />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2
                className="cw-cv-cutout-word m-0 text-2xl sm:text-3xl"
                aria-label="SKILLS AND LANGUAGES"
              >
                <span className="font-['Anton'] text-[#171313] mr-1">S</span>
                <span className="cw-cv-tile cw-cv-tile--black mr-1" style={{ transform: 'rotate(5deg)' }}>
                  K
                </span>
                <span className="font-['Anton'] text-[#171313]">ILLS</span>
              </h2>
              <span className="cw-cv-section-kicker">06 · TOOLKIT &amp; LANGUAGES</span>
            </div>

            <div className="cw-cv-skill-groups">
              {RESUME_SKILL_GROUPS.map((group) => (
                <div key={group.id}>
                  <h3 className="cw-cv-skill-group-title">{group.title}</h3>
                  <div className="cw-cv-clippings">
                    {group.items.map((item) => (
                      <span key={item} className="cw-cv-clipping">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="cw-cv-lang-box">
              <h3 className="font-['Space_Mono'] text-xs font-bold uppercase tracking-[0.14em] text-[#FFF8E8] m-0">
                Languages
              </h3>
              <div className="cw-cv-lang-grid">
                {RESUME_LANGUAGES.map((lang) => (
                  <div key={lang.language} className="cw-cv-lang-item">
                    <span className="cw-cv-lang-name">{lang.language}</span>
                    <span className="cw-cv-lang-level">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            BOTTOM EDITORIAL ACTION STRIP
           ====================================================== */}
        <footer className="cw-cv-footer-cta" aria-label="Resume actions">
          <div>
            <div className="inline-flex items-center gap-1.5 font-['Space_Mono'] text-xs font-bold uppercase tracking-widest text-[#48182F] mb-1">
              <Sparkles className="w-3.5 h-3.5 text-[#F02783]" />
              <span>AVAILABLE FOR BRAND &amp; CONTENT ROLES · BARCELONA / REMOTE</span>
            </div>
            <p className="font-['Syne'] text-xl sm:text-2xl font-extrabold text-[#171313] m-0">
              Take the 2026 dossier offline or explore the visual archive.
            </p>
          </div>

          <div className="cw-cv-footer-actions">
            <a
              href={RESUME_PDF_PATH}
              download={RESUME_PDF_FILENAME}
              className="cw-cv-stamp-btn cw-cv-stamp-btn--dark"
            >
              <Download className="w-4 h-4" />
              <span>Download CV (PDF)</span>
            </a>

            <a
              href="mailto:Cecilia.Du.Official@gmail.com"
              className="cw-cv-stamp-btn"
            >
              <Mail className="w-4 h-4" />
              <span>Email Cecilia</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigate('/work')}
              className="cw-cv-stamp-btn"
            >
              <span>Selected Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};
