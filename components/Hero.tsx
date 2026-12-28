"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { useI18n } from "@/lib/i18n";
import { hero, profile, stats } from "@/lib/data";
import { sound } from "@/lib/sound";
import { assetPath } from "@/lib/basePath";
import { Down, Go } from "./motion/Icon";

const at = (i: number) => ({ "--i": i }) as CSSProperties;

function CairoTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const read = () =>
      setTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Africa/Cairo",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date())
      );
    read();
    const id = setInterval(read, 30_000);
    return () => clearInterval(id);
  }, []);
  // Reserved width: the clock arrives without moving the line.
  return (
    <span className="force-ltr inline-block min-w-[8ch] tabular-nums" suppressHydrationWarning>
      {time}
    </span>
  );
}

/** Name, role and the way to get in touch, all inside the first screen. */
export default function Hero() {
  const { lang, pick } = useI18n();
  const ar = lang === "ar";

  return (
    <section id="top" className="cv-hero relative overflow-hidden pb-[clamp(2.5rem,5vw,4.5rem)] pt-[clamp(7rem,14vh,9.5rem)]">
      <div className="rules pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container relative">
        <p className="label">{pick(hero.kicker)}</p>
        <h1 className="display cv-name settle mt-5">{pick(profile.name)}</h1>
        <p className="t-3 mt-4">{pick(profile.role)}</p>

        <div className="mt-[clamp(2rem,4.5vw,4rem)] grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-12">
          <div className="settle md:col-span-7 lg:col-span-6" style={at(1)}>
            <p className="t-3 max-w-[26ch]">
              {pick(hero.lead)} {pick(hero.outline)}
            </p>
            <p className="lede mt-5">{pick(hero.sub)}</p>
            <div className="no-print mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#contact" data-magnetic onClick={() => sound.click("crisp")} className="btn btn-light">
                {ar ? "تواصل معي" : "Get in touch"}
                <Go />
              </a>
              <a href={profile.cvPdf} download="Muhamed-Alaa-Visual-CV.pdf" onClick={() => sound.click("soft")} className="btn btn-ghost">
                {ar ? "تحميل السيرة الذاتية البصرية (PDF)" : "Executive Visual CV (PDF)"}
                <Down />
              </a>
            </div>
            <a href={`mailto:${profile.email}`} className="link force-ltr latin mt-6">
              {profile.email}
            </a>
            <p className="no-print mt-6 text-muted">
              {ar ? "متاح لمشاريع مختارة" : "Available for Select Commissions"}
              <span className="mx-2 text-faint" aria-hidden="true">
                /
              </span>
              {ar ? "القاهرة" : "Cairo, EG"} <CairoTime />
            </p>
          </div>

          <figure className="settle no-print w-[min(62vw,15rem)] md:col-span-4 md:col-start-9 md:w-full md:max-w-[22rem] md:justify-self-end" style={at(2)}>
            <div data-tilt>
              <Image
                src={assetPath("/portrait.webp")}
                alt={pick(profile.name)}
                width={640}
                height={853}
                priority
                sizes="(max-width: 768px) 62vw, 352px"
                className="aspect-[3/4] w-full bg-surface object-cover object-top grayscale"
              />
            </div>
            <figcaption className="label latin mt-3 text-faint">
              {profile.alias} · EST. {profile.established}
            </figcaption>
          </figure>
        </div>

        <dl className="mt-[clamp(2.5rem,5vw,4.5rem)] grid grid-cols-1 border-t border-line-strong sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.value} className="flex items-baseline justify-between gap-6 border-line py-4 max-sm:border-b sm:block sm:py-6">
              <dt className="latin display t-2 force-ltr rtl:text-right">{s.value}</dt>
              <dd className="text-muted sm:mt-2">{pick(s.label)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
