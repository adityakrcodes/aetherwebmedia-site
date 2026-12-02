"use client";

import { useEffect, useRef, useState } from "react";

const LETTERS = "aether".split("");

/**
 * The hero wordmark as two stacked copies of the word: the white band behind, and the hollow bodies on top
 * (see .wordmark-letters in globals.css). The hollow copy is filled with the stage's own light; this lines
 * that light up with the stage by measuring where each letter sits and writing one stylesheet (rules keyed
 * by position), so no element carries inline styles. Measured again whenever the stage or the word resizes.
 */
export default function WordmarkLetters() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [rule, setRule] = useState("");

  useEffect(() => {
    const hollow = ref.current;
    const stage = hollow?.closest<HTMLElement>(".aurora-stage");
    if (!hollow || !stage) return;
    const place = () => {
      const s = stage.getBoundingClientRect();
      const r = hollow.getBoundingClientRect();
      const x = r.left - s.left - stage.clientLeft;
      const y = r.top - s.top - stage.clientTop;
      // Layout offsets ignore the rise and hover transforms, so the light stays put as letters move.
      const letters = [...hollow.children] as HTMLElement[];
      setRule(
        `.wm-hollow>span{--sw:${stage.clientWidth}px;--sh:${stage.clientHeight}px}` +
          letters
            .map(
              (el, i) =>
                `.wm-hollow>span:nth-child(${i + 1}){--sx:${(-(x + el.offsetLeft)).toFixed(1)}px;--sy:${(-(y + el.offsetTop)).toFixed(1)}px}`,
            )
            .join(""),
      );
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(stage);
    ro.observe(hollow);
    document.fonts?.ready.then(place);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="wordmark-letters font-wide">
      {rule && <style>{rule}</style>}
      <p className="wm-layer wm-band">
        {LETTERS.map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </p>
      <p ref={ref} className="wm-layer wm-hollow">
        {LETTERS.map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </p>
    </div>
  );
}
