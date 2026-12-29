import { useEffect, useRef } from "react";

// Each cell occupies 32 × 32 pixels, including its transparent margins.
const actions = {
  sit: { rows: [0], frames: 1, frameTime: 1000, time: [2700, 5400] },
  walk: { rows: [7, 6], frames: 8, frameTime: 135, time: [1900, 5500] },
  sleep: { rows: [14, 15], frames: 2, frameTime: 850, time: [5500, 9500] },
  yawn: { rows: [32], frames: 8, frameTime: 165, time: [1800, 3100], once: true },
  wash: { rows: [36], frames: 9, frameTime: 190, time: [1900, 3400] },
  scratch: { rows: [39, 40], frames: 11, frameTime: 150, time: [1900, 3100], once: true },
};

const transitions = {
  sit: ["walk", "walk", "walk", "sit", "sleep", "wash", "yawn", "scratch"],
  walk: ["walk", "walk", "sit", "sit", "sit", "sleep", "wash"],
  sleep: ["sit", "walk", "yawn"],
  yawn: ["sit", "sleep", "walk"],
  wash: ["sit", "sit", "walk"],
  scratch: ["sit", "sit", "walk"],
};

const walkSpeed = 26;

function startAction(name, direction) {
  const { rows, time, ...animation } = actions[name];
  const [minimum, maximum] = time;

  return {
    ...animation,
    name,
    direction,
    row: rows[direction < 0 ? 0 : rows.length - 1],
    duration: minimum + Math.random() * (maximum - minimum),
    elapsed: 0,
  };
}

export function AboutCat() {
  const trackRef = useRef(null);
  const spriteRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const sprite = spriteRef.current;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let action = startAction("sit", 1);
    let frameSize = sprite.offsetWidth;
    let maxX = Math.max(0, track.clientWidth - frameSize);
    let x = maxX * 0.2;
    let displayedX;
    let displayedFrame;
    let previousTime = null;
    let animationFrame = null;
    let visible = false;

    function draw() {
      const pixelX = Math.round(x);
      if (pixelX !== displayedX) {
        sprite.style.transform = `translateX(${pixelX}px)`;
        displayedX = pixelX;
      }

      const step = Math.floor(action.elapsed / action.frameTime);
      const frame = action.once ? Math.min(step, action.frames - 1) : step % action.frames;
      const position = `${-frame * frameSize}px ${-action.row * frameSize}px`;
      if (position !== displayedFrame) {
        sprite.style.backgroundPosition = position;
        displayedFrame = position;
      }
    }

    function nextAction() {
      const options = transitions[action.name];
      const name = options[Math.floor(Math.random() * options.length)];
      if (name !== "walk") return startAction(name, action.direction);
      if (maxX === 0) return startAction("sit", action.direction);

      let direction = Math.random() < 0.5 ? -1 : 1;
      if (x <= 4) direction = 1;
      else if (x >= maxX - 4) direction = -1;
      return startAction("walk", direction);
    }

    function animate(time) {
      const delta = previousTime === null ? 0 : Math.min(time - previousTime, 50);
      previousTime = time;
      action.elapsed += delta;

      let reachedEdge = false;
      if (action.name === "walk") {
        const distance = walkSpeed * (delta / 1000) * action.direction;
        x = Math.max(0, Math.min(maxX, x + distance));
        reachedEdge = action.direction < 0 ? x === 0 : x === maxX;
      }
      if (reachedEdge || action.elapsed >= action.duration) action = nextAction();

      draw();
      animationFrame = window.requestAnimationFrame(animate);
    }

    function syncPlayback() {
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
      animationFrame = null;
      previousTime = null;

      if (motionPreference.matches) {
        action = startAction("sit", action.direction);
        draw();
      } else if (visible) {
        animationFrame = window.requestAnimationFrame(animate);
      }
    }

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    const sizeObserver = new ResizeObserver(() => {
      frameSize = sprite.offsetWidth;
      maxX = Math.max(0, track.clientWidth - frameSize);
      x = Math.min(x, maxX);
      draw();
    });

    draw();
    visibilityObserver.observe(track);
    sizeObserver.observe(track);
    motionPreference.addEventListener("change", syncPlayback);

    return () => {
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
      visibilityObserver.disconnect();
      sizeObserver.disconnect();
      motionPreference.removeEventListener("change", syncPlayback);
    };
  }, []);

  return (
    <div ref={trackRef} className="about-cat" aria-hidden="true">
      <span ref={spriteRef} className="about-cat-sprite" />
    </div>
  );
}
