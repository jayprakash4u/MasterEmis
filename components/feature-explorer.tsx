"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { FeaturePreview } from "./feature-preview";
import { features } from "./feature-catalog";


export function FeatureExplorer() {
  const track = useRef<HTMLUListElement>(null);
  const touchActive = useRef(false);
  const [playing, setPlaying] = useState(true);
  const [position, setPosition] = useState({ start: true, end: false });

  useEffect(() => {
    const list = track.current;
    if (!list) return;
    const observer = new ResizeObserver(updatePosition);
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const respectMotionPreference = () => setPlaying(!motion.matches);
    respectMotionPreference();
    motion.addEventListener("change", respectMotionPreference);
    return () => motion.removeEventListener("change", respectMotionPreference);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (touchActive.current || document.hidden) return;
      const list = track.current;
      if (!list) return;
      const bounds = list.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
      if (list.scrollLeft + list.clientWidth >= list.scrollWidth - 2) {
        list.scrollTo({ left: 0, behavior: "instant" });
        return;
      }
      move(1);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [playing]);

  function updatePosition() {
    const list = track.current;
    if (!list) return;
    setPosition({
      start: list.scrollLeft <= 2,
      end: list.scrollLeft + list.clientWidth >= list.scrollWidth - 2,
    });
  }

  function move(direction: number) {
    const list = track.current;
    const first = list?.children[0] as HTMLElement | undefined;
    const second = list?.children[1] as HTMLElement | undefined;
    if (!list || !first || !second) return;
    list.scrollBy({
      left: direction * (second.offsetLeft - first.offsetLeft),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section className="feature-explorer" data-paused={!playing} id="features" aria-labelledby="features-title">
      <div className="shell">
        <div className="explorer-heading">
          <div>
            <h2 id="features-title">Tools for everyday school management</h2>
            <p>Explore the features that connect admissions, academics, finance, and communication.</p>
          </div>
          <div className="feature-controls" role="group" aria-label="Browse feature cards">
            <button type="button" aria-label={playing ? "Pause feature carousel" : "Play feature carousel"} onClick={() => setPlaying(value => !value)}>
              {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
            </button>
            <button type="button" aria-label="Previous feature" aria-controls="feature-track" disabled={position.start} onClick={() => move(-1)}><ArrowLeft aria-hidden="true" /></button>
            <button type="button" aria-label="Next feature" aria-controls="feature-track" disabled={position.end} onClick={() => move(1)}><ArrowRight aria-hidden="true" /></button>
          </div>
        </div>
        <ul className="feature-track" id="feature-track" ref={track} onScroll={updatePosition}
          onPointerDown={(event) => { touchActive.current = event.pointerType !== "mouse"; }}
          onPointerUp={() => { touchActive.current = false; }}
          onPointerCancel={() => { touchActive.current = false; }}
          tabIndex={0} aria-label="School management features">
          {features.map(({ title, text, preview }) => (
            <li className="feature-slide" key={title}>
              <article className="feature-card-body">
                <FeaturePreview kind={preview} />
                <div className="feature-card-copy">
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
