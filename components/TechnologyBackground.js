'use client';

import { useEffect, useRef } from 'react';

const technologyMarks = [
  { name: 'Python', logo: 'python', left: 8, top: 18, flowX: .4, flowY: 1, size: 56, opacity: .48, driftX: '-5vw', driftY: '4vh', duration: '54s', delay: '-28s' },
  { name: 'Java', logo: 'java', left: 29, top: 13, flowX: -.48, flowY: .8, size: 48, opacity: .38, driftX: '4vw', driftY: '-3vh', duration: '62s', delay: '-11s' },
  { name: 'JavaScript', logo: 'javascript', left: 53, top: 23, flowX: .62, flowY: 1, size: 48, opacity: .5, driftX: '-4vw', driftY: '5vh', duration: '48s', delay: '-32s' },
  { name: 'React', logo: 'react', left: 84, top: 19, flowX: -.55, flowY: .9, size: 44, opacity: .43, driftX: '4vw', driftY: '4vh', duration: '58s', delay: '-19s' },
  { name: 'Node.js', logo: 'nodejs', left: 17, top: 62, flowX: .55, flowY: .85, size: 52, opacity: .42, driftX: '5vw', driftY: '-4vh', duration: '63s', delay: '-38s' },
  { name: 'Git', logo: 'git', left: 42, top: 72, flowX: -.62, flowY: .8, size: 42, opacity: .46, driftX: '-4vw', driftY: '-4vh', duration: '51s', delay: '-7s' },
  { name: 'GitHub', logo: 'github', left: 73, top: 69, flowX: .48, flowY: 1, size: 44, opacity: .46, driftX: '4vw', driftY: '3vh', duration: '66s', delay: '-45s' },
  { name: 'PostgreSQL database', logo: 'postgresql', left: 91, top: 48, flowX: -.5, flowY: .95, size: 48, opacity: .4, driftX: '-3vw', driftY: '5vh', duration: '56s', delay: '-23s' },
  { name: 'HTML5', logo: 'html5', left: 62, top: 47, flowX: .55, flowY: .8, size: 44, opacity: .48, driftX: '3vw', driftY: '-4vh', duration: '59s', delay: '-35s' },
  { name: 'CSS3', logo: 'css3', left: 34, top: 43, flowX: -.5, flowY: .9, size: 44, opacity: .46, driftX: '-4vw', driftY: '3vh', duration: '68s', delay: '-16s' },
  { name: 'Next.js', logo: 'nextjs', left: 12, top: 84, flowX: .6, flowY: 1, size: 48, opacity: .5, driftX: '4vw', driftY: '-3vh', duration: '57s', delay: '-41s' },
  { name: 'TensorFlow', logo: 'tensorflow', left: 87, top: 86, flowX: -.6, flowY: .82, size: 52, opacity: .45, driftX: '-4vw', driftY: '-3vh', duration: '65s', delay: '-5s' },
  { name: 'Vercel deployment', logo: 'vercel', left: 49, top: 9, flowX: .45, flowY: .95, size: 46, opacity: .48, driftX: '3vw', driftY: '4vh', duration: '53s', delay: '-26s' },
  { name: 'GraphQL API', logo: 'graphql', left: 24, top: 35, flowX: -.55, flowY: .88, size: 44, opacity: .43, driftX: '3vw', driftY: '4vh', duration: '61s', delay: '-14s' },
  { name: 'TypeScript', logo: 'typescript', left: 78, top: 36, flowX: .6, flowY: 1, size: 42, opacity: .47, driftX: '-4vw', driftY: '3vh', duration: '58s', delay: '-30s' },
  { name: 'Bash terminal', logo: 'bash', left: 56, top: 88, flowX: -.52, flowY: .9, size: 42, opacity: .4, driftX: '4vw', driftY: '-3vh', duration: '67s', delay: '-21s' },
  { name: 'PyTorch', logo: 'pytorch', left: 6, top: 47, flowX: .54, flowY: .84, size: 48, opacity: .46, driftX: '3vw', driftY: '-4vh', duration: '55s', delay: '-18s' },
  { name: 'Docker', logo: 'docker', left: 94, top: 76, flowX: -.58, flowY: .98, size: 48, opacity: .43, driftX: '-3vw', driftY: '-4vh', duration: '64s', delay: '-37s' },
];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function TechnologyBackground() {
  const backgroundRef = useRef(null);

  useEffect(() => {
    const background = backgroundRef.current;
    if (!background) return undefined;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionPreference.matches;
    let tracks = [];

    const collectTracks = (resetPositions = false) => {
      const previous = new Map(tracks.map((track) => [track.element, track]));
      tracks = [...background.querySelectorAll('.technology-mark')].map((element) => {
        const mark = technologyMarks[Number(element.dataset.markIndex)];
        const oldTrack = previous.get(element);
        const track = {
          element,
          drift: element.querySelector('.technology-mark-drift')?.getAnimations().find((animation) => animation.animationName === 'technology-drift'),
          rotation: element.querySelector('.technology-mark-spin')?.getAnimations().find((animation) => animation.animationName === 'technology-rotation'),
          baseX: Number.parseFloat(window.getComputedStyle(element).left) || (mark.left / 100) * window.innerWidth,
          baseY: Number.parseFloat(window.getComputedStyle(element).top) || (mark.top / 100) * window.innerHeight,
          flowX: mark.flowX,
          flowY: mark.flowY,
          size: mark.size,
          x: resetPositions ? 0 : oldTrack?.x || 0,
          y: resetPositions ? 0 : oldTrack?.y || 0,
        };
        if (resetPositions || !oldTrack) element.style.transform = 'translate3d(0, 0, 0)';
        return track;
      });
    };

    const setRate = (animation, rate) => {
      if (animation) animation.playbackRate = rate;
    };
    const wrapPosition = (offset, origin, extent, margin) => {
      const position = origin + offset;
      if (position < -margin) return extent + margin - origin;
      if (position > extent + margin) return -margin - origin;
      return offset;
    };

    collectTracks(true);

    let previousScrollY = window.scrollY;
    let previousScrollAt = performance.now();
    let targetVelocity = 0;
    let velocity = 0;
    let rotationRate = 1;
    let previousFrameAt = previousScrollAt;
    let frameId = null;

    const animateSpeed = (now) => {
      frameId = null;
      const elapsed = Math.min(now - previousFrameAt, 250);
      const deltaSeconds = elapsed / 1000;
      previousFrameAt = now;
      const wantedVelocity = now - previousScrollAt > 80 ? 0 : targetVelocity;
      velocity += (wantedVelocity - velocity) * (1 - Math.exp(-elapsed / 210));

      const intensity = Math.abs(velocity);
      const driftRate = 1 + intensity * 4;
      const wantedRotationRate = velocity < -0.012 ? -(1 + intensity * 5) : 1 + intensity * 5;
      rotationRate += (wantedRotationRate - rotationRate) * (1 - Math.exp(-elapsed / 210));
      const flowPixelsPerSecond = 420;

      tracks.forEach((track) => {
        track.x += velocity * flowPixelsPerSecond * track.flowX * deltaSeconds;
        track.y -= velocity * flowPixelsPerSecond * track.flowY * deltaSeconds;
        track.x = wrapPosition(track.x, track.baseX, window.innerWidth, track.size);
        track.y = wrapPosition(track.y, track.baseY, window.innerHeight, track.size);
        track.element.style.transform = `translate3d(${track.x.toFixed(2)}px, ${track.y.toFixed(2)}px, 0)`;
        setRate(track.drift, driftRate);
        setRate(track.rotation, rotationRate);
      });

      if (Math.abs(velocity) > 0.004 || Math.abs(rotationRate - 1) > 0.02 || now - previousScrollAt < 450) {
        frameId = window.requestAnimationFrame(animateSpeed);
      }
    };

    const onScroll = () => {
      if (reducedMotion) return;
      const now = performance.now();
      const nextScrollY = window.scrollY;
      const elapsed = Math.max(16, Math.min(100, now - previousScrollAt));
      targetVelocity = clamp((nextScrollY - previousScrollY) / elapsed / 1.2, -1, 1);
      previousScrollY = nextScrollY;
      previousScrollAt = now;
      if (frameId === null) frameId = window.requestAnimationFrame(animateSpeed);
    };

    const onResize = () => collectTracks(true);
    const onMotionPreferenceChange = (event) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        if (frameId !== null) window.cancelAnimationFrame(frameId);
        frameId = null;
        velocity = 0;
        targetVelocity = 0;
        rotationRate = 1;
        tracks.forEach((track) => {
          track.element.style.transform = 'translate3d(0, 0, 0)';
          setRate(track.drift, 1);
          setRate(track.rotation, 1);
        });
      } else collectTracks(true);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    motionPreference.addEventListener?.('change', onMotionPreferenceChange);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      motionPreference.removeEventListener?.('change', onMotionPreferenceChange);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return <div ref={backgroundRef} className="technology-background" aria-hidden="true">
    {technologyMarks.map(({ name, logo, left, top, size, opacity, driftX, driftY, duration, delay }, index) => <span
      key={name}
      className="technology-mark"
      data-mark-index={index}
      style={{ '--mark-left': `${left}%`, '--mark-top': `${top}%`, '--drift-x': driftX, '--drift-y': driftY, '--mark-size': `${size}px`, '--mark-opacity': opacity, '--drift-duration': duration, '--drift-delay': delay, '--rotation-duration': `${112 + (index % 6) * 19}s`, '--rotation-delay': `${-index * 7}s` }}
    >
      <span className="technology-mark-drift">
        <span className="technology-mark-spin">
          <img className="technology-mark-logo" src={`/technology/${logo}.svg`} alt="" draggable="false"/>
        </span>
      </span>
    </span>)}
  </div>;
}
