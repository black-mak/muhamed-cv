"use client";

import { useI18n } from "@/lib/i18n";
import { experience, education } from "@/lib/data";
import SectionHead from "./SectionHead";
import Reveal from "./motion/Reveal";

const MILESTONES = [
  {
    years: "2014 — 2018",
    labelEn: "Formative Practice & Calligraphy",
    labelAr: "الممارسة المبكرة ودراسات الخط العربي",
    badge: "FOUNDATION",
  },
  {
    years: "2018 — 2019",
    labelEn: "Russian Cultural Center Diploma",
    labelAr: "دبلومة التصميم — المركز الروسي (ممتاز)",
    badge: "ACADEMIC",
  },
  {
    years: "2019 — 2023",
    labelEn: "Operations Leadership (15+ Team)",
    labelAr: "قيادة العمليات الميدانية والفرق (١٥+ عضواً)",
    badge: "OPERATIONS",
  },
  {
    years: "2021 — 2022",
    labelEn: "British Cultural Center (132h English)",
    labelAr: "اللغة الإنجليزية المعتمدة — المركز البريطاني",
    badge: "COMMUNICATION",
  },
  {
    years: "2023 — Present",
    labelEn: "BLACK-MAK® Studio Practice",
    labelAr: "ممارسة الاستوديو والهويات الدولية المستقلة",
    badge: "SOVEREIGN",
  },
];

/** Every role open, dates in one column: a recruiter reads it in one pass. */
export default function Experience() {
  const { t, pick, lang } = useI18n();
  const ar = lang === "ar";
  const row = "print-avoid-break grid grid-cols-1 gap-x-12 gap-y-4 border-t border-line py-[clamp(1.5rem,2.75vw,2.5rem)] lg:grid-cols-12";

  return (
    <section id="experience" className="section border-t border-line bg-surface">
      <div className="container">
        <SectionHead index={t("idx.experience")} title={t("section.experience")} />

        <ol>
          {experience.map((job) => (
            <Reveal as="li" key={job.from} className={row}>
              <div className="lg:col-span-3">
                <p className="text-[clamp(1rem,1.2vw,1.125rem)] font-normal leading-snug tabular-nums text-ink">
                  {job.from} — {pick(job.to)}
                </p>
                <p className="mt-1 text-[0.875rem] text-muted">{pick(job.tag)}</p>
              </div>
              <div className="lg:col-span-9">
                <h3 className="text-[clamp(1.125rem,1.4vw,1.3rem)] font-bold leading-snug tracking-[-0.01em]">{pick(job.role)}</h3>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">
                  {pick(job.org)}
                  <span className="mx-2 text-faint" aria-hidden="true">
                    /
                  </span>
                  {pick(job.place)}
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-x-12 gap-y-2.5 xl:grid-cols-2">
                  {job.bullets.map((b) => (
                    <li key={b.en} className="relative max-w-[62ch] ps-5 text-[0.95rem] leading-relaxed text-ink/90 before:absolute before:start-0 before:top-[0.75em] before:h-px before:w-2.5 before:bg-ink">
                      {pick(b)}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="border-t border-line-strong pt-8">
          <h3 className="text-[clamp(1.2rem,1.65vw,1.45rem)] font-bold leading-tight tracking-[-0.01em]">{ar ? "مسار التطور المهني (٢٠١٤ — ٢٠٢٦)" : "Career trajectory & milestones"}</h3>
          <ol className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
            {MILESTONES.map((m) => (
              <li key={m.years} className="print-avoid-break border-t border-line py-4">
                <p className="font-bold tabular-nums">
                  <span className="force-ltr">{m.years}</span>
                </p>
                <p className="mt-1.5 text-muted">{ar ? m.labelAr : m.labelEn}</p>
                <p className="label latin mt-2 text-faint">{m.badge}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="mt-[clamp(3rem,6vw,5rem)]">
          <h3 className="text-[clamp(1.2rem,1.65vw,1.45rem)] font-bold leading-tight tracking-[-0.01em]">{t("section.education")}</h3>
          <ul className="mt-6 grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {education.map((edu) => (
              <li key={edu.from} className="print-avoid-break border-t border-line py-5">
                <p className="tabular-nums text-muted">
                  <span className="force-ltr">
                    {edu.from} — {edu.to}
                  </span>
                </p>
                <h4 className="mt-1 text-[1.15rem] font-bold">{pick(edu.degree)}</h4>
                <p className="text-muted">{pick(edu.org)}</p>
                <p className="mt-2 max-w-[56ch] text-[0.95rem] text-muted">{pick(edu.note)}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
