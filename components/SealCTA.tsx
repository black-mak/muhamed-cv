"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { seal, STUDIO_URL } from "@/lib/data";
import { sound } from "@/lib/sound";
import { MARK_VIEWBOX, MarkPaths } from "./BrandMark";
import Headline from "./motion/Headline";
import { Go } from "./motion/Icon";
import Reveal from "./motion/Reveal";

const RING_EN = "BLACK-MAK STUDIO · MUHAMED ALAA · EST. 2014 · ";
const RING_AR = "استوديو بلاك-ماك · محمد علاء · منذ ٢٠١٤ ·".split(" ").filter(Boolean);
const RADIUS = 86;

/**
 * The door to the studio, and the one place the seal gold is spent. The ring
 * is a closed circle: English closes by solved letter-spacing, Arabic keeps
 * its joins and closes by placing whole words at solved offsets.
 */
export default function SealCTA() {
  const { pick, lang } = useI18n();
  const text = useRef<SVGTextElement>(null);
  const [spacing, setSpacing] = useState(3.4);
  const [offsets, setOffsets] = useState<number[]>(() => RING_AR.map((_, i) => i * 60));

  useEffect(() => {
    let live = true;
    const solve = () => {
      const el = text.current;
      if (!live || !el || typeof el.getComputedTextLength !== "function") return;
      const around = 2 * Math.PI * RADIUS;
      if (lang === "en") {
        el.style.letterSpacing = "0px";
        const natural = el.getComputedTextLength();
        el.style.letterSpacing = "";
        const s = (around - natural) / RING_EN.length;
        if (s > 0) setSpacing(s);
      } else {
        const lens = Array.from(el.querySelectorAll("textPath"), (p) => p.getComputedTextLength());
        const gap = Math.max(2, (around - lens.reduce((a, b) => a + b, 0)) / lens.length);
        let at = 0;
        setOffsets(
          lens.map((l) => {
            const o = at;
            at += l + gap;
            return o;
          })
        );
      }
    };
    document.fonts?.ready.then(solve);
    return () => {
      live = false;
    };
  }, [lang]);

  return (
    <section id="studio" className="no-print section obsidian overflow-hidden border-t border-line">
      <div className="container grid grid-cols-1 items-center gap-x-12 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="label mb-5 text-faint">{pick(seal.eyebrow)}</p>
          <Headline className="t-1" html={pick(seal.line)} />
          <p className="lede mt-7">{pick(seal.sub)}</p>
          <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" data-magnetic onClick={() => sound.click("crisp")} className="btn btn-light mt-8">
            {pick(seal.center)}
            <Go />
          </a>
        </div>
        <Reveal className="justify-self-center lg:col-span-5 lg:justify-self-end">
          <a
            href={STUDIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true"
            data-magnetic
            className="seal relative grid w-[min(74vw,24rem)] place-items-center"
          >
            <svg viewBox="0 0 220 220" className="seal-ring w-full">
              <defs>
                <path id="seal-ring" d={`M110,110 m-${RADIUS},0 a${RADIUS},${RADIUS} 0 1,1 ${RADIUS * 2},0 a${RADIUS},${RADIUS} 0 1,1 -${RADIUS * 2},0`} />
              </defs>
              <circle cx="110" cy="110" r="106" fill="none" stroke="var(--line-strong)" strokeWidth=".6" />
              <circle cx="110" cy="110" r="76" fill="none" stroke="var(--line-strong)" strokeWidth=".6" />
              {lang === "ar" ? (
                <text ref={text} fontSize="11" fill="var(--seal)" style={{ fontFamily: "var(--font-ar)" }}>
                  {RING_AR.map((w, i) => (
                    <textPath key={`${w}-${i}`} href="#seal-ring" startOffset={offsets[i]}>
                      {w}
                    </textPath>
                  ))}
                </text>
              ) : (
                <text ref={text} fontSize="9.5" letterSpacing={spacing} fill="var(--seal)" className="mono">
                  <textPath href="#seal-ring">{RING_EN}</textPath>
                </text>
              )}
            </svg>
            <svg viewBox={MARK_VIEWBOX} className="absolute w-[34%]">
              <MarkPaths />
            </svg>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
