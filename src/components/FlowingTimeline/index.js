import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CATEGORIES, MILESTONES } from '../../data/achievements';
import MilestoneArtwork from './MilestoneArtwork';
import styles from './FlowingTimeline.module.css';

const yearLabel = item => item.year ? String(item.year) : 'Community';
const clamp = index => Math.max(0, Math.min(MILESTONES.length - 1, index));
const railY = index => 66 + 24 * Math.sin(index * 1.42 - .65);

const MilestoneCard = React.memo(function MilestoneCard({ item, index }) {
  const category = CATEGORIES[item.category];
  return <article className={styles.card}>
    <div className={styles.art}>
      {item.logo ? <img className={`${styles.heroLogo} ${item.logoTone === 'dark' ? styles.heroLogoDark : ''} ${item.logoTone === 'light' ? styles.heroLogoLight : ''}`} src={item.logo} alt={item.logoAlt || ''} /> : <MilestoneArtwork category={item.category} variant={index} />}
      <span className={styles.artLabel}>{category.icon} &nbsp;{category.label}</span>
      <span className={styles.artYear}>{yearLabel(item)}</span>
    </div>
    <div className={styles.cardBody}>
      <span className={styles.rule} style={{ background: category.color }} />
      <h3>{item.title}</h3>
      <p>{item.detail}</p>
      <div className={styles.cardFooter}><span>Achievement</span><span>{String(index + 1).padStart(2, '0')} / {String(MILESTONES.length).padStart(2, '0')}</span></div>
    </div>
  </article>;
});

function Rail({ active, position, select }) {
  const viewport = useRef(null);
  const gesture = useRef(null);
  const dragged = useRef(false);
  const wheelTime = useRef(0);
  const [width, setWidth] = useState(900);
  const spacing = Math.max(105, Math.min(190, width / 5.5));
  const totalWidth = width + (MILESTONES.length - 1) * spacing;
  const center = width / 2;
  const path = useMemo(() => {
    const samples = Math.ceil(totalWidth / 4);
    return Array.from({ length: samples + 1 }, (_, i) => {
      const x = i / samples * totalWidth;
      return `${i ? 'L' : 'M'}${x.toFixed(1)},${railY((x - center) / spacing).toFixed(1)}`;
    }).join(' ');
  }, [totalWidth, center, spacing]);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return undefined;
    const measure = () => { if (element.clientWidth) setWidth(element.clientWidth); };
    measure();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (observer) observer.observe(element);
    window.addEventListener('resize', measure);
    return () => { if (observer) observer.disconnect(); window.removeEventListener('resize', measure); };
  }, []);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return undefined;
    const onWheel = event => {
      const delta = event.shiftKey ? (event.deltaX || event.deltaY) : event.deltaX;
      if (Math.abs(delta) < 12 || (!event.shiftKey && Math.abs(delta) < Math.abs(event.deltaY))) return;
      const next = clamp(active + Math.sign(delta));
      if (next === active) return;
      event.preventDefault();
      if (Date.now() - wheelTime.current > 450) {
        wheelTime.current = Date.now();
        select(next);
      }
    };
    element.addEventListener('wheel', onWheel, { passive: false });
    return () => element.removeEventListener('wheel', onWheel);
  }, [active, select]);

  const onPointerDown = event => {
    if (event.button !== 0) return;
    gesture.current = { x: event.clientX, y: event.clientY };
  };
  const onPointerMove = event => {
    if (!gesture.current) return;
    const dx = event.clientX - gesture.current.x;
    if (Math.abs(dx) > 20 && Math.abs(dx) > Math.abs(event.clientY - gesture.current.y)) {
      dragged.current = true;
      if (!event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.setPointerCapture(event.pointerId);
    }
  };
  const onPointerUp = event => {
    if (!gesture.current) return;
    const dx = event.clientX - gesture.current.x;
    if (dragged.current && Math.abs(dx) > 35) {
      const steps = Math.max(1, Math.min(4, Math.round(Math.abs(dx) / spacing)));
      select(clamp(active - Math.sign(dx) * steps));
    }
    gesture.current = null;
    window.setTimeout(() => { dragged.current = false; }, 0);
  };

  return <div className={styles.rail} ref={viewport}
    onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp}
    onPointerCancel={() => { gesture.current = null; dragged.current = false; }}
    onClickCapture={event => { if (dragged.current) { event.preventDefault(); event.stopPropagation(); } }}>
    <div className={styles.railTrack} style={{ width: totalWidth, transform: `translate3d(${-position * spacing}px, 0, 0)` }}>
      <svg className={styles.railSvg} width={totalWidth} height="132" aria-hidden="true">
        <defs><clipPath id="flow-progress"><rect width={center + position * spacing} height="132" /></clipPath></defs>
        <path d={path} className={styles.railLine} />
        <path d={path} className={styles.progressLine} clipPath="url(#flow-progress)" />
      </svg>
      {MILESTONES.map((item, index) => <button key={index} type="button"
        className={`${styles.marker} ${index === active ? styles.selectedMarker : ''}`}
        style={{ left: center + index * spacing, top: railY(index) }}
        tabIndex={index === active ? 0 : -1}
        aria-label={`${yearLabel(item)} — ${item.title}, milestone ${index + 1}`}
        aria-current={index === active ? 'step' : undefined}
        onClick={() => select(index)}>
        {(index === active || index === 0 || item.year !== MILESTONES[index - 1].year) &&
          <span className={styles.markerLabel}>{yearLabel(item)}</span>}<span className={styles.markerDot} />
      </button>)}
    </div>
    <svg className={styles.connector} width={width} height="100%" aria-hidden="true">
      <line x1={center + (active - position) * spacing} y1={railY(active) + 13}
        x2={center} y2="100%" />
    </svg>
  </div>;
}

export default function FlowingTimeline() {
  const [active, setActive] = useState(0);
  const [position, setPosition] = useState(0);
  const [stageHeight, setStageHeight] = useState(590);
  const [previous, setPrevious] = useState(null);
  const [direction, setDirection] = useState(1);
  const [list, setList] = useState(false);
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const touch = useRef(null);
  const region = useRef(null);
  const focusMarker = useRef(false);
  const runway = useRef(null);
  const stage = useRef(null);
  const currentPosition = useRef(0);
  const currentIndex = useRef(0);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (previous === null) return undefined;
    const timer = window.setTimeout(() => setPrevious(null), 380);
    return () => window.clearTimeout(timer);
  }, [previous, active]);
  useEffect(() => {
    if (focusMarker.current && region.current) {
      region.current.querySelector('[aria-current="step"]')?.focus({ preventScroll: true });
      focusMarker.current = false;
    }
  }, [active]);

  const applyPosition = useCallback(value => {
    const bounded = clamp(value);
    const nextIndex = Math.round(bounded);
    if (nextIndex !== currentIndex.current) {
      setDirection(nextIndex > currentIndex.current ? 1 : -1);
      setPrevious(currentIndex.current);
      currentIndex.current = nextIndex;
      setActive(nextIndex);
    }
    currentPosition.current = bounded;
    setPosition(bounded);
  }, []);

  const showList = reduced || list;
  useEffect(() => {
    if (showList || !runway.current || !stage.current) return undefined;
    const track = runway.current;
    const panel = stage.current;
    let frame = 0;
    let lastTime = 0;
    let target = currentPosition.current;

    const measure = () => {
      const height = Math.ceil(panel.getBoundingClientRect().height);
      if (height > 0) setStageHeight(height);
      const travel = track.offsetHeight - panel.offsetHeight;
      if (travel <= 0) return;
      const top = parseFloat(window.getComputedStyle(panel).top) || 84;
      target = clamp((top - track.getBoundingClientRect().top) / travel * (MILESTONES.length - 1));
    };
    const draw = time => {
      frame = 0;
      const dt = lastTime ? Math.min(50, time - lastTime) : 16;
      lastTime = time;
      const distance = target - currentPosition.current;
      if (Math.abs(distance) < .001) {
        if (distance) applyPosition(target);
        lastTime = 0;
        return;
      }
      applyPosition(currentPosition.current + distance * (1 - Math.exp(-dt / 85)));
      frame = window.requestAnimationFrame(draw);
    };
    const schedule = () => {
      measure();
      if (!frame) frame = window.requestAnimationFrame(draw);
    };
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    if (observer) observer.observe(panel);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [showList, applyPosition]);

  const select = useCallback(index => {
    const next = clamp(index);
    const track = runway.current;
    const panel = stage.current;
    const travel = track && panel ? track.offsetHeight - panel.offsetHeight : 0;
    if (travel <= 0) {
      applyPosition(next);
      return;
    }
    const top = parseFloat(window.getComputedStyle(panel).top) || 84;
    const destination = window.scrollY + track.getBoundingClientRect().top - top
      + travel * next / (MILESTONES.length - 1);
    window.scrollTo({ top: destination, behavior: 'smooth' });
  }, [applyPosition]);

  const onKeyDown = event => {
    if (list || reduced || event.target.closest('button[aria-pressed]')) return;
    let next;
    if (event.key === 'ArrowRight') next = active + 1;
    else if (event.key === 'ArrowLeft') next = active - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = MILESTONES.length - 1;
    else return;
    event.preventDefault();
    if (clamp(next) !== active) {
      focusMarker.current = true;
      select(next);
    }
  };
  return <section ref={region} className={styles.section} aria-labelledby="timeline-title" onKeyDown={onKeyDown}>
    <div className={styles.heading}>
      <div><div className={styles.kicker}>EXPLORE THE YEARS</div><h2 id="timeline-title">Achievement timeline</h2></div>
      {!reduced && <button type="button" className={styles.toggle} onClick={() => setList(!list)} aria-pressed={list}>{list ? 'Show timeline' : 'Read as list'}</button>}
    </div>
    {showList ? <ol className={styles.list}>{MILESTONES.map((item, index) => <li key={index}>
      <span className={styles.listYear}>{yearLabel(item)}</span>
      {item.logo && <span className={`${styles.listLogo} ${item.logoTone === 'dark' ? styles.listLogoDark : ''} ${item.logoTone === 'light' ? styles.listLogoLight : ''} ${item.logoTone === 'transparent' ? styles.listLogoTransparent : ''}`}><img src={item.logo} alt={item.logoAlt || ''} /></span>}
      <div><small style={{ color: `color-mix(in srgb, ${CATEGORIES[item.category].color} 35%, var(--text))` }}>{CATEGORIES[item.category].label}</small><h3>{item.title}</h3><p>{item.detail}</p></div>
    </li>)}</ol> : <div ref={runway} className={styles.runway}
      style={{ '--steps': MILESTONES.length - 1, '--stage-size': `${stageHeight}px` }}>
      <div ref={stage} className={styles.stage}>
      <Rail active={active} position={position} select={select} />
      <div className={styles.cardArea}
        onTouchStart={event => { touch.current = event.touches[0].clientX; }}
        onTouchEnd={event => {
          if (touch.current === null) return;
          const dx = event.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 55) select(active - Math.sign(dx));
          touch.current = null;
        }}>
        {previous !== null && <div className={styles.exiting} aria-hidden="true"><MilestoneCard item={MILESTONES[previous]} index={previous} /></div>}
        <div key={active} className={styles.entering} style={{ '--direction': direction }} aria-live="polite" aria-atomic="true">
          <MilestoneCard item={MILESTONES[active]} index={active} />
        </div>
      </div>
      <div className={styles.controls}>
        <button type="button" aria-label="Previous milestone" disabled={active === 0} onClick={() => select(active - 1)}>←</button>
        <div className={styles.progress} aria-label={`Milestone ${active + 1} of ${MILESTONES.length}`}>
          <span>{String(active + 1).padStart(2, '0')} <i>/</i> {String(MILESTONES.length).padStart(2, '0')}</span>
          <div><b style={{ width: `${(position + 1) / MILESTONES.length * 100}%` }} /></div>
        </div>
        <button type="button" aria-label="Next milestone" disabled={active === MILESTONES.length - 1} onClick={() => select(active + 1)}>→</button>
      </div>
      <p className={styles.hint}>Scroll to explore, or select a year.</p>
      </div>
    </div>}
  </section>;
}
