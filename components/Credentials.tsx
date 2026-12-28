"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { certificates, interests, languages, type Cert } from "@/lib/data";
import { STAGGER } from "@/lib/motion";
import { sound } from "@/lib/sound";
import SectionHead from "./SectionHead";
import Reveal from "./motion/Reveal";

const CertDialog = dynamic(() => import("./CertDialog"), { ssr: false });

export default function Credentials() {
  const { t, pick } = useI18n();
  const [cert, setCert] = useState<Cert | null>(null);
  const close = useCallback(() => setCert(null), []);

  return (
    <section id="credentials" className="section border-t border-line">
      <div className="container">
        <SectionHead size="t-2" index={t("idx.credentials")} title={t("section.credentials")} note={t("cred.note")} />

        <ul className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-3">
          {certificates.map((c, i) => (
            <Reveal as="li" key={c.thumb} delay={i * STAGGER.item} className="print-avoid-break">
              <button
                type="button"
                data-cursor="zoom"
                onClick={() => {
                  sound.click("soft");
                  setCert(c);
                }}
                className="group block w-full text-start"
              >
                <div data-tilt className="no-print overflow-hidden bg-surface">
                  <Image
                    src={c.thumb}
                    alt=""
                    width={640}
                    height={480}
                    sizes="(max-width: 768px) 92vw, 30vw"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <p className="mt-4 tabular-nums text-faint">
                  <span className="force-ltr">{c.years}</span>
                </p>
                <h3 className="mt-1 text-[1.15rem] font-bold leading-snug">{pick(c.title)}</h3>
                <p className="mt-1 text-muted">{pick(c.org)}</p>
                <span className="link no-print mt-2">{t("cred.view")}</span>
              </button>
            </Reveal>
          ))}
        </ul>

        <div className="mt-[clamp(3.5rem,7vw,6rem)] border-t border-line-strong pt-8">
          <h3 className="t-3">{t("section.languages")}</h3>
          <div className="mt-6 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
            {languages.map((l) => (
              <div key={l.name.en} className="print-avoid-break">
                <p className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <span className="text-[1.15rem] font-bold">{pick(l.name)}</span>
                  <span className="text-muted">{pick(l.level)}</span>
                </p>
                <div className="mt-3 h-[3px] bg-line" aria-hidden="true">
                  <Reveal kind="cut" className="h-full">
                    <div className="h-full bg-ink" style={{ width: `${l.percent}%` }} />
                  </Reveal>
                </div>
                <p className="mt-3 max-w-[56ch] text-[0.95rem] text-muted">{pick(l.note)}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-muted">
            <span className="font-bold text-ink">{t("section.interests")}</span>
            <span className="ms-4">{interests.map(pick).join(" · ")}</span>
          </p>
        </div>
      </div>
      <CertDialog cert={cert} onClose={close} />
    </section>
  );
}
