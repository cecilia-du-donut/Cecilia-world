import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  X,
  ZoomIn,
} from 'lucide-react';
import { PERSONAL_CANVAS_PROJECT } from '../data/personalCanvas';
import './PersonalCanvasPage.css';

interface PersonalCanvasPageProps {
  onNavigate?: (path: string) => void;
}

interface CanvasLightboxState {
  src: string;
  alt: string;
  caption: string;
}

function formatVideoClock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const PersonalCanvasPage: React.FC<PersonalCanvasPageProps> = ({ onNavigate }) => {
  const [zoomedShot, setZoomedShot] = useState<CanvasLightboxState | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const data = PERSONAL_CANVAS_PROJECT;

  useEffect(() => {
    if (!zoomedShot) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setZoomedShot(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [zoomedShot]);

  const togglePlayPause = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, []);

  const handleRestart = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    setCurrentTime(0);
    try {
      await video.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const next = Number(event.target.value);
    video.currentTime = next;
    setCurrentTime(next);
  };

  const handleFullscreen = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const webkitVideo = video as HTMLVideoElement & {
      webkitEnterFullscreen?: () => void;
    };
    if (video.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
    } else if (webkitVideo.webkitEnterFullscreen) {
      webkitVideo.webkitEnterFullscreen();
    }
  }, []);

  return (
    <>
      {/* Fixed cream backing strictly beneath global Header so scrolling never covers headings */}
      <div className="cw-pc-header-scrim" aria-hidden="true" />

      <section
        className="cw-pc-page"
        aria-label="Personal Canvas — Independent Digital Product Case Study"
      >
        <div className="cw-pc-sheet">
          {/* Sub-navigation back to Selected Work & What's In My Bag / Menu */}
          <div className="cw-pc-topbar">
            <span className="cw-pc-topbar__crumb cw-mono">{data.crumb}</span>

            <div className="cw-pc-topbar__actions">
              <button
                type="button"
                onClick={() => onNavigate?.('/work')}
                className="cw-pc-nav-pill cw-pc-nav-pill--blush cw-mono"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>SELECTED WORK</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate?.('/?bag=open')}
                className="cw-pc-nav-pill cw-mono"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>BACK TO MY BAG</span>
              </button>
            </div>
          </div>

          {/* 01 — THE IDEA: Textured Dusty-Rose Magazine Cover Spread with Compact Cutout UI */}
          <section className="cw-pc-section cw-pc-idea-zine" aria-labelledby="cw-pc-idea-title">
            <div className="cw-pc-zine-folio cw-mono" aria-hidden="true">
              <span>CECILIA&apos;S WORLD</span>
              <span>{data.category}</span>
              <span>ISSUE · PERSONAL CANVAS</span>
            </div>

            <div className="cw-pc-zine-grid">
              {/* Left: Compact Scrapbook-Framed Real Product Screenshot */}
              <div className="cw-pc-zine-media">
                <div className="cw-pc-zine-cutout">
                  <span className="cw-pc-hero-tape" aria-hidden="true" />
                  <span className="cw-pc-hero-tape cw-pc-hero-tape--bottom" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => setZoomedShot(data.idea.heroScreenshot)}
                    className="cw-pc-zine-shot-btn"
                    aria-label="Enlarge Personal Canvas main interface screenshot"
                  >
                    <img
                      src={data.idea.heroScreenshot.src}
                      alt={data.idea.heroScreenshot.alt}
                      className="cw-pc-zine-shot-img"
                      loading="eager"
                    />
                    <span className="cw-pc-zine-zoom-tag cw-mono">
                      <ZoomIn className="w-3 h-3" aria-hidden="true" />
                      <span>ENLARGE UI</span>
                    </span>
                  </button>

                  <svg
                    viewBox="0 0 40 40"
                    className="cw-pc-zine-star"
                    aria-hidden="true"
                  >
                    <path
                      d="M20 2 L24.8 14.2 L38 15.2 L27.8 23.4 L31 36.4 L20 29.2 L9 36.4 L12.2 23.4 L2 15.2 L15.2 14.2 Z"
                      fill="currentColor"
                      stroke="#481A34"
                      strokeWidth="1.7"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Right: High-Contrast Expressive Editorial Zine Typography */}
              <div className="cw-pc-zine-copy">
                <div className="cw-pc-zine-tags">
                  <span className="cw-pc-zine-sticker cw-mono">{data.idea.code}</span>
                  <span className="cw-pc-zine-oval cw-mono">
                    * interactive career strategy tool
                  </span>
                </div>

                <h1 id="cw-pc-idea-title" className="cw-pc-zine-title">
                  <span className="cw-pc-zine-title__condensed">PERSONAL</span>{' '}
                  <span className="cw-pc-zine-title__serif">CANVAS</span>
                </h1>

                <div className="cw-pc-zine-rule" aria-hidden="true">
                  <span className="cw-pc-zine-rule__dot" />
                  <span className="cw-pc-zine-rule__line" />
                  <span className="cw-pc-zine-rule__dot" />
                </div>

                <p className="cw-pc-zine-subtitle">{data.idea.subtitle}</p>
                <p className="cw-pc-zine-intro">{data.idea.intro}</p>

                <div className="cw-pc-zine-foot-note" aria-hidden="true">
                  <svg viewBox="0 0 48 24" fill="none" className="cw-pc-zine-arrow">
                    <path
                      d="M44 16 C30 22, 16 18, 6 7 M14 6 L5 6 L6 15"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="cw-pc-zine-handnote">live web product</span>
                  <span className="cw-pc-zine-signature">by Cecilia</span>
                </div>
              </div>
            </div>
          </section>

          {/* 02 — THE VALUE: Asymmetric Two-Column Editorial × Scrapbook Collage */}
          <section className="cw-pc-section cw-pc-value" aria-labelledby="cw-pc-value-title">
            <div className="cw-pc-value__left">
              <span className="cw-pc-kicker cw-mono">{data.value.code}</span>
              <h2 id="cw-pc-value-title" className="cw-pc-value__title">
                More Than a{' '}
                <span className="cw-pc-value__highlight">Career Worksheet.</span>
              </h2>

              <div className="cw-pc-value__collage">
                <span className="cw-pc-paper-slip">
                  <span className="cw-pc-paper-slip__tape" aria-hidden="true" />
                  <span className="cw-pc-value__tag cw-mono">{data.value.stampLabel}</span>
                </span>

                <div className="cw-pc-value__note-wrap" aria-hidden="true">
                  <span className="cw-pc-handnote">{data.value.marginNote}</span>
                  <svg viewBox="0 0 56 26" fill="none" className="cw-pc-value__arrow">
                    <path
                      d="M4 16 C20 22, 36 18, 50 7 M41 6 L51 6 L49 15"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="cw-pc-value__prose">
              <span className="cw-pc-value__pin" aria-hidden="true" />
              {data.value.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* 03 — FROM IDEA TO PRODUCT: 3 Editorial Stages + Layered Dusty-Pink Scrapbook Phone Mockup */}
          <section className="cw-pc-section cw-pc-process" aria-labelledby="cw-pc-process-title">
            <div className="cw-pc-process__left">
              <div>
                <span className="cw-pc-kicker cw-mono">{data.process.code}</span>
                <h2 id="cw-pc-process-title" className="cw-pc-process__title">
                  {data.process.title}
                </h2>
              </div>

              <div className="cw-pc-stage-list">
                {data.process.stages.map((stage) => (
                  <article key={stage.number} className="cw-pc-stage-item">
                    <span className="cw-pc-stage-item__num">{stage.number}</span>
                    <div>
                      <h3 className="cw-pc-stage-item__title">{stage.title}</h3>
                      <p className="cw-pc-stage-item__desc">{stage.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="cw-pc-phone-stage">
              <span className="cw-pc-phone-tape" aria-hidden="true" />
              <svg viewBox="0 0 36 36" className="cw-pc-phone-star" aria-hidden="true">
                <path
                  d="M18 2 L22.2 12.8 L34 13.8 L24.8 20.8 L27.8 32.4 L18 26 L8.2 32.4 L11.2 20.8 L2 13.8 L13.8 12.8 Z"
                  fill="currentColor"
                  stroke="#481A34"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>

              <div className="cw-pc-phone-callout" aria-hidden="true">
                <span className="cw-pc-handnote">
                  {data.process.mobileDemo.handwrittenLabel}
                </span>
                <svg
                  viewBox="0 0 44 34"
                  fill="none"
                  className="cw-pc-phone-arrow"
                >
                  <path
                    d="M4 6 C18 4, 28 12, 34 27 M26 24 L34 28 L37 19"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div className="cw-pc-phone-device">
                <div className="cw-pc-phone-island" aria-hidden="true" />
                <div
                  className="cw-pc-phone-screen"
                  onClick={() => void togglePlayPause()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === ' ' || e.key === 'Enter') {
                      e.preventDefault();
                      void togglePlayPause();
                    }
                  }}
                  aria-label={
                    isPlaying
                      ? 'Pause Personal Canvas mobile walkthrough'
                      : 'Play Personal Canvas mobile walkthrough'
                  }
                >
                  <video
                    ref={videoRef}
                    poster={data.process.mobileDemo.posterSrc}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    className="cw-pc-phone-video"
                    aria-label={data.process.mobileDemo.caption}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
                  >
                    <source src={data.process.mobileDemo.videoMp4Src} type="video/mp4" />
                  </video>
                </div>
              </div>

              <div className="cw-pc-phone-controls" aria-label="Mobile walkthrough video controls">
                <div className="cw-pc-phone-controls__row">
                  <button
                    type="button"
                    onClick={() => void togglePlayPause()}
                    className="cw-pc-phone-btn"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3 h-3" aria-hidden="true" />
                        <span>PAUSE</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3" aria-hidden="true" />
                        <span>PLAY</span>
                      </>
                    )}
                  </button>

                  <span className="cw-pc-phone-time cw-mono">
                    {formatVideoClock(currentTime)} / {formatVideoClock(duration)}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => void handleRestart()}
                      className="cw-pc-phone-btn"
                      aria-label="Restart mobile walkthrough video"
                      title="Restart"
                    >
                      <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleFullscreen}
                      className="cw-pc-phone-btn"
                      aria-label="Fullscreen mobile walkthrough video"
                      title="Fullscreen"
                    >
                      <Maximize2 className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <input
                  type="range"
                  min={0}
                  max={duration > 0 ? duration : 100}
                  step={0.1}
                  value={duration > 0 ? currentTime : 0}
                  onChange={handleSeek}
                  className="cw-pc-phone-scrubber"
                  aria-label="Seek mobile walkthrough timeline"
                />
              </div>
            </div>
          </section>

          {/* 04 — MY CONTRIBUTION: Soft Blush-Pink & Cream Scrapbook Paper Spread (Burgundy Typography) */}
          <section className="cw-pc-section cw-pc-role" aria-labelledby="cw-pc-role-title">
            <span className="cw-pc-role__tape" aria-hidden="true" />
            <div className="cw-pc-role__intro">
              <span className="cw-pc-kicker cw-mono">{data.role.code}</span>
              <h2 id="cw-pc-role-title" className="cw-pc-role__title">
                {data.role.title}
              </h2>
              <p className="cw-pc-role__desc">{data.role.description}</p>
            </div>

            <ul className="cw-pc-role__list" aria-label="Contributions from concept to launch">
              {data.role.items.map((item, idx) => (
                <li key={item.title} className="cw-pc-role__item">
                  <span className="cw-pc-role__num cw-mono">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="cw-pc-role__body">
                    <h3 className="cw-pc-role__item-title">{item.title}</h3>
                    <p className="cw-pc-role__item-desc">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* 05 — EXPLORE THE PRODUCT */}
          <section className="cw-pc-section cw-pc-explore" aria-labelledby="cw-pc-explore-title">
            <div className="cw-pc-explore__copy">
              <span className="cw-pc-kicker cw-mono">{data.explore.code}</span>
              <h2 id="cw-pc-explore-title" className="cw-pc-explore__title">
                {data.explore.title}
              </h2>
              <p className="cw-pc-explore__intro">{data.explore.intro}</p>
            </div>

            <div className="cw-pc-explore__action">
              <div className="cw-pc-explore__note" aria-hidden="true">
                <span className="cw-pc-handnote">try the live workbook</span>
                <svg viewBox="0 0 46 20" fill="none" className="cw-pc-explore__arrow">
                  <path
                    d="M3 12 C17 16, 30 14, 42 7 M35 4 L43 6 L40 14"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <a
                href={data.explore.ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cw-pc-cta-btn"
              >
                <span>{data.explore.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>
      </section>

      {zoomedShot && (
        <div
          className="cw-pc-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged Personal Canvas screenshot"
          onClick={() => setZoomedShot(null)}
        >
          <div className="cw-pc-lightbox__panel" onClick={(e) => e.stopPropagation()}>
            <div className="cw-pc-lightbox__head">
              <span className="cw-mono cw-pc-lightbox__caption">
                {zoomedShot.caption}
              </span>
              <button
                type="button"
                onClick={() => setZoomedShot(null)}
                className="cw-pc-lightbox__close"
                aria-label="Close enlarged screenshot"
                autoFocus
              >
                <span>CLOSE</span>
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="cw-pc-lightbox__img-wrap">
              <img
                src={zoomedShot.src}
                alt={zoomedShot.alt}
                className="cw-pc-lightbox__img"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
