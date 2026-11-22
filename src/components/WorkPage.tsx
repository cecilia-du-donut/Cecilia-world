import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { SELECTED_WORK_INTRO, WORK_SKELETON_PROJECTS } from '../data/selectedWork';
import { VinylRecordAnchor } from './VinylRecordAnchor';
import { BASE_ORBIT_ANGLES, WorkPolaroidItem } from './WorkPolaroidItem';
import { WorkDetailOverlay } from './WorkDetailOverlay';
import './WorkPage.css';

// Scattered pastel lavender stars inspired by the reference composition
const BACKDROP_STARS = [
  { top: '7%', left: '16%', size: 30, rot: -14 },
  { top: '18%', left: '4%', size: 46, rot: 12 },
  { top: '34%', left: '18%', size: 34, rot: -8 },
  { top: '48%', left: '5%', size: 28, rot: 22 },
  { top: '6%', left: '31%', size: 18, rot: 18 },
  { top: '8%', right: '26%', size: 36, rot: -18 },
  { top: '11%', right: '11%', size: 22, rot: 10 },
  { top: '17%', right: '2%', size: 42, rot: -12 },
  { top: '28%', right: '7%', size: 48, rot: 14 },
  { top: '49%', right: '6%', size: 26, rot: -20 },
];

const TURNTABLE_DEG_PER_SEC = 4.2; // Serene, restrained continuous rotation (~85s/rev)
const SPOTLIGHT_ANCHOR_DEG = -46; // Upper-left focal quadrant aligned with 01 start angle

function normalizeSignedDeg(deg: number): number {
  let d = ((deg % 360) + 360) % 360;
  if (d > 180) d -= 360;
  return d;
}

interface WorkPageProps {
  onNavigate?: (path: string) => void;
}

export const WorkPage: React.FC<WorkPageProps> = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [detailOpen, setDetailOpen] = useState<boolean>(false);
  const [isVinylSpinning, setIsVinylSpinning] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const stageRef = useRef<HTMLDivElement | null>(null);
  const vinylSpinRef = useRef<HTMLDivElement | null>(null);
  const slotElsRef = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);

  const turntableAngleRef = useRef<number>(0);
  const angularVelocityRef = useRef<number>(isVinylSpinning ? TURNTABLE_DEG_PER_SEC : 0);
  const impulseVelocityRef = useRef<number>(0);
  const targetAngleRef = useRef<number | null>(null);

  const activeIndexRef = useRef<number>(0);
  const isVinylSpinningRef = useRef<boolean>(isVinylSpinning);
  const detailOpenRef = useRef<boolean>(detailOpen);
  const isHoveringCoverRef = useRef<boolean>(false);
  const dragLastXRef = useRef<number | null>(null);
  const dragTotalPxRef = useRef<number>(0);
  const dragTriggeredRef = useRef<boolean>(false);

  const totalCount = WORK_SKELETON_PROJECTS.length;
  const activeProject = WORK_SKELETON_PROJECTS[activeIndex];

  useEffect(() => {
    isVinylSpinningRef.current = isVinylSpinning;
  }, [isVinylSpinning]);

  useEffect(() => {
    detailOpenRef.current = detailOpen;
  }, [detailOpen]);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const rotateTargetIntoSpotlight = useCallback((targetIdx: number) => {
    const desiredOffset = SPOTLIGHT_ANCHOR_DEG - BASE_ORBIT_ANGLES[targetIdx];
    const delta = normalizeSignedDeg(desiredOffset - turntableAngleRef.current);
    impulseVelocityRef.current = 0;
    activeIndexRef.current = targetIdx;
    setActiveIndex(targetIdx);

    if (detailOpenRef.current) {
      turntableAngleRef.current += delta;
      targetAngleRef.current = null;
    } else {
      targetAngleRef.current = turntableAngleRef.current + delta;
    }
  }, []);

  const stepSpotlight = useCallback(
    (direction: 1 | -1) => {
      const nextIdx = (activeIndexRef.current + direction + totalCount) % totalCount;
      rotateTargetIntoSpotlight(nextIdx);
    },
    [rotateTargetIntoSpotlight, totalCount]
  );

  const jumpSpotlightTo = useCallback(
    (targetIndex: number) => {
      rotateTargetIntoSpotlight(targetIndex);
    },
    [rotateTargetIntoSpotlight]
  );

  // Unified turntable loop: synced LP + 4 covers with hover deceleration & scroll/drag inertia
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const applyTransforms = () => {
      const angle = turntableAngleRef.current;

      if (vinylSpinRef.current) {
        vinylSpinRef.current.style.transform = `rotate(${angle.toFixed(3)}deg)`;
      }

      let closestIdx = activeIndexRef.current;
      let closestDist = 360;

      for (let i = 0; i < BASE_ORBIT_ANGLES.length; i += 1) {
        const slotAngle = BASE_ORBIT_ANGLES[i] + angle;
        const rad = (slotAngle * Math.PI) / 180;
        const ox = Math.sin(rad);
        const oy = -Math.cos(rad);

        const el = slotElsRef.current[i];
        if (el) {
          el.style.setProperty('--cw-ox', ox.toFixed(5));
          el.style.setProperty('--cw-oy', oy.toFixed(5));
        }

        const distFromAnchor = Math.abs(normalizeSignedDeg(slotAngle - SPOTLIGHT_ANCHOR_DEG));
        if (distFromAnchor < closestDist) {
          closestDist = distFromAnchor;
          closestIdx = i;
        }
      }

      if (!detailOpenRef.current && targetAngleRef.current === null && closestIdx !== activeIndexRef.current) {
        activeIndexRef.current = closestIdx;
        setActiveIndex(closestIdx);
      }
    };

    const tick = (now: number) => {
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(rawDt, 0.05);

      const pausedByOverlay = detailOpenRef.current;
      const dragging = dragLastXRef.current !== null;

      if (!pausedByOverlay && !dragging) {
        if (targetAngleRef.current !== null) {
          const remaining = targetAngleRef.current - turntableAngleRef.current;
          if (Math.abs(remaining) < 0.2) {
            turntableAngleRef.current = targetAngleRef.current;
            targetAngleRef.current = null;
          } else {
            turntableAngleRef.current += remaining * Math.min(1, dt * 7.5);
          }
        } else {
          // Ambient serene spin (pauses gently whenever hovering a cover so clicking is effortless)
          const targetBaseSpeed =
            isVinylSpinningRef.current && !isHoveringCoverRef.current ? TURNTABLE_DEG_PER_SEC : 0;
          angularVelocityRef.current +=
            (targetBaseSpeed - angularVelocityRef.current) * Math.min(1, dt * 6);

          // Subtle decaying inertia from mouse wheel / scroll / drag release
          impulseVelocityRef.current *= Math.exp(-5.2 * dt);
          if (Math.abs(impulseVelocityRef.current) < 0.05) {
            impulseVelocityRef.current = 0;
          }

          turntableAngleRef.current +=
            (angularVelocityRef.current + impulseVelocityRef.current) * dt;
        }
      }

      applyTransforms();
      rafId = window.requestAnimationFrame(tick);
    };

    applyTransforms();
    rafId = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Subtle passive page-scroll & turntable wheel follow without ever blocking normal scrolling
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      if (detailOpenRef.current) return;
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      if (Math.abs(dy) > 0.2) {
        targetAngleRef.current = null;
        turntableAngleRef.current += dy * 0.12;
      }
    };

    const stageEl = stageRef.current;
    const handleWheel = (event: WheelEvent) => {
      if (detailOpenRef.current) return;
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (Math.abs(delta) < 0.5) return;
      targetAngleRef.current = null;
      const clampedDelta = Math.max(-80, Math.min(80, delta));
      impulseVelocityRef.current = Math.max(
        -95,
        Math.min(95, impulseVelocityRef.current + clampedDelta * 0.42)
      );
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    stageEl?.addEventListener('wheel', handleWheel, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      stageEl?.removeEventListener('wheel', handleWheel);
    };
  }, []);

  // Keyboard arrows step highlight smoothly while on Archive view
  useEffect(() => {
    if (detailOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      const targetTag = (event.target as HTMLElement | null)?.tagName;
      if (targetTag === 'INPUT' || targetTag === 'TEXTAREA') return;

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepSpotlight(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepSpotlight(1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [detailOpen, stepSpotlight]);

  const handleOpenProject = useCallback((index: number) => {
    if (dragTriggeredRef.current) {
      dragTriggeredRef.current = false;
      return;
    }
    const desiredOffset = SPOTLIGHT_ANCHOR_DEG - BASE_ORBIT_ANGLES[index];
    const delta = normalizeSignedDeg(desiredOffset - turntableAngleRef.current);
    turntableAngleRef.current += delta;
    targetAngleRef.current = null;
    impulseVelocityRef.current = 0;
    detailOpenRef.current = true;
    activeIndexRef.current = index;
    setActiveIndex(index);
    setDetailOpen(true);
  }, []);

  const handleCloseDetail = useCallback(() => {
    detailOpenRef.current = false;
    setDetailOpen(false);
    const activeId = WORK_SKELETON_PROJECTS[activeIndex]?.id;
    window.requestAnimationFrame(() => {
      if (!activeId || !stageRef.current) return;
      const btns = stageRef.current.querySelectorAll<HTMLButtonElement>('.cw-arc-item');
      btns[activeIndex]?.focus({ preventScroll: true });
    });
  }, [activeIndex]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (detailOpenRef.current) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragLastXRef.current = event.clientX;
    dragTotalPxRef.current = 0;
    dragTriggeredRef.current = false;
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragLastXRef.current === null || detailOpenRef.current) return;
    const dx = event.clientX - dragLastXRef.current;
    dragLastXRef.current = event.clientX;
    dragTotalPxRef.current += Math.abs(dx);

    if (dragTotalPxRef.current > 12) {
      dragTriggeredRef.current = true;
      targetAngleRef.current = null;
    }

    turntableAngleRef.current += dx * 0.26;
    impulseVelocityRef.current = Math.max(-90, Math.min(90, dx * 2.2));
  };

  const handlePointerEnd = () => {
    dragLastXRef.current = null;
    window.setTimeout(() => {
      dragTriggeredRef.current = false;
    }, 60);
  };

  const handleCoverHoverChange = useCallback((hovered: boolean) => {
    isHoveringCoverRef.current = hovered;
  }, []);

  return (
    <>
      <section className="cw-work" aria-label="Selected Work — The Creative Archive">
        {/* Decorative Scattered Lavender Stars */}
        <div className="cw-work__stars" aria-hidden="true">
          {BACKDROP_STARS.map((star, idx) => (
            <svg
              key={idx}
              viewBox="0 0 40 40"
              className="cw-work__star"
              style={{
                top: star.top,
                left: star.left,
                right: star.right,
                width: `${star.size}px`,
                height: `${star.size}px`,
                transform: `rotate(${star.rot}deg)`,
              }}
            >
              <path
                d="M20 2 L25.2 13.8 L38 15.2 L28.4 23.8 L31.2 36.4 L20 29.8 L8.8 36.4 L11.6 23.8 L2 15.2 L14.8 13.8 Z"
                fill="#B8A8F8"
                stroke="#B8A8F8"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          ))}
        </div>

        <div className="cw-work__container">
          {/* Playful Arched Pink Title + Editorial Subtitle */}
          <header className="cw-work__hero">
            <h1 className="sr-only">
              {SELECTED_WORK_INTRO.titlePrimary} — {SELECTED_WORK_INTRO.titleSecondary}
            </h1>

            <svg
              viewBox="0 0 820 126"
              className="cw-work__arched-svg"
              aria-hidden="true"
            >
              <defs>
                <path id="cw-title-arch" d="M 48,116 Q 410,16 772,116" />
              </defs>
              <text className="cw-work__arched-text">
                <textPath href="#cw-title-arch" startOffset="50%" textAnchor="middle">
                  {SELECTED_WORK_INTRO.titlePrimary}
                </textPath>
              </text>
            </svg>

            <div className="cw-work__sublock">
              <span className="cw-work__sub-title">
                {SELECTED_WORK_INTRO.titleSecondary}
              </span>
              <p className="cw-work__subtitle">{SELECTED_WORK_INTRO.subtitle}</p>
            </div>
          </header>

          {/* Unified Turntable: Serene Synced Rotation + Hover Freeze + Wheel/Drag Inertia */}
          <div
            ref={stageRef}
            className="cw-turntable-stage cw-turntable-stage--interactive"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            role="region"
            aria-label="Interactive vinyl record archive turntable"
          >
            <div className="cw-turntable-hub">
              <VinylRecordAnchor spinRef={vinylSpinRef} />

              {WORK_SKELETON_PROJECTS.map((project, index) => (
                <WorkPolaroidItem
                  key={project.id}
                  project={project}
                  slotIndex={index}
                  isActiveSpotlight={index === activeIndex}
                  onSelect={() => handleOpenProject(index)}
                  slotRef={(el) => {
                    slotElsRef.current[index] = el;
                  }}
                  onHoverChange={handleCoverHoverChange}
                />
              ))}
            </div>
          </div>

          {/* Crisp Carousel Controls Dock cleanly below turntable without blocking vinyl or labels */}
          <div className="cw-carousel-bar">
            <button
              type="button"
              onClick={() => stepSpotlight(-1)}
              className="cw-carousel-btn"
              aria-label="Rotate turntable to previous project"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>PREV</span>
            </button>

            <div className="cw-carousel-dots" role="tablist" aria-label="Select vinyl track">
              {WORK_SKELETON_PROJECTS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => jumpSpotlightTo(idx)}
                    className={`cw-carousel-dot${isActive ? ' cw-carousel-dot--active' : ''}`}
                    aria-label={`Rotate to ${item.fullTitle}`}
                  >
                    {item.id}
                  </button>
                );
              })}
            </div>

            <div className="cw-carousel-right">
              <button
                type="button"
                onClick={() => setIsVinylSpinning((prev) => !prev)}
                className="cw-carousel-btn cw-carousel-btn--quiet"
                aria-label={isVinylSpinning ? 'Pause turntable rotation' : 'Resume turntable rotation'}
              >
                {isVinylSpinning ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>PAUSE</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>SPIN</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => stepSpotlight(1)}
                className="cw-carousel-btn"
                aria-label="Rotate turntable to next project"
              >
                <span>NEXT</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Preserved Full-Viewport Detail Skeleton Overlay */}
      {detailOpen && (
        <WorkDetailOverlay
          project={activeProject}
          projectIndex={activeIndex}
          onClose={handleCloseDetail}
          onPrevProject={() => stepSpotlight(-1)}
          onNextProject={() => stepSpotlight(1)}
          onSelectProject={(idx) => jumpSpotlightTo(idx)}
        />
      )}
    </>
  );
};
