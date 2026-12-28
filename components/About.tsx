"use client";

import { useI18n } from "@/lib/i18n";
import { about, profile, socials } from "@/lib/data";
import SectionHead from "./SectionHead";
import { Go } from "./motion/Icon";
import Reveal from "./motion/Reveal";

export default function About() {
  const { t, pick } = useI18n();
  const facts = [
    [about.facts.based, pick(profile.location)],
    [about.facts.since, profile.established],
    [about.facts.langs, pick(about.facts.langsValue)],
    [about.facts.status, pick(about.facts.available)],
  ] as const;

  return (
    <section id="about" className="section border-t border-line">
      <div className="container">
        <SectionHead index={t("idx.about")} title={pick(about.title)} note={pick(about.note)} />
        <div className="grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-12">
          <Reveal className="max-w-[64ch] space-y-5 lg:col-span-7">
            <p className="lede !max-w-none [&_strong]:text-ink" dangerouslySetInnerHTML={{ __html: pick(about.p1) }} />
            <p className="text-muted">{pick(about.p2)}</p>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <dl className="border-t border-line">
              {facts.map(([k, v]) => (
                <div key={k.en} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-line py-3.5">
                  <dt className="text-muted">{pick(k)}</dt>
                  <dd className="font-bold">{v}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-8 font-bold">{t("section.connect")}</h3>
            <ul className="mt-1 flex flex-wrap gap-x-7">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link latin">
                    {s.label}
                    <Go />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
