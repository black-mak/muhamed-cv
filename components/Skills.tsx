"use client";

import { useI18n } from "@/lib/i18n";
import { skills } from "@/lib/data";
import { STAGGER } from "@/lib/motion";
import SectionHead from "./SectionHead";
import Reveal from "./motion/Reveal";

/** Twelve skills in three columns. Nothing to click, nothing to miss. */
export default function Skills() {
  const { t, pick } = useI18n();
  return (
    <section id="skills" className="section border-t border-line">
      <div className="container">
        <SectionHead index={t("idx.skills")} title={t("section.skills")} note={t("skills.note")} />
        <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-3">
          {skills.map((g, i) => (
            <Reveal key={g.cat.en} delay={i * STAGGER.item} className="print-avoid-break">
              <h3 className="t-3">{pick(g.cat)}</h3>
              <ul className="mt-5 border-t border-line-strong">
                {g.items.map((s) => (
                  <li key={s.name.en} className="border-b border-line py-3.5">
                    {pick(s.name)}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <div className="label latin mt-12 flex flex-wrap justify-between gap-x-8 gap-y-2 text-faint" dir="ltr">
          <span>Standard: Swiss Precision · Typographic Restraint · Zero Visual Noise</span>
          <span>BLACK-MAK Studio Practice · 2018 — 2026</span>
        </div>
      </div>
    </section>
  );
}
