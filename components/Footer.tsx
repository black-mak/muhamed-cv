"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { profile, socials } from "@/lib/data";

const WORD = "MUHAMED ALAA";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="no-print overflow-hidden border-t border-line pt-[clamp(3rem,6vw,5rem)]">
      <div className="container flex flex-col justify-between gap-8 md:flex-row">
        <div>
          <Link href="/#top" className="latin t-3">
            BLACK-MAK
          </Link>
          <p className="mt-4 max-w-[42ch] text-muted">{t("footer.tagline")}</p>
        </div>
        <nav className="flex flex-wrap gap-x-7" aria-label="Social">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="latin py-2 !leading-normal text-muted transition-colors hover:text-ink">
              {s.label}
            </a>
          ))}
        </nav>
      </div>

      {/* The name: always Latin, always left to right, always whole. */}
      <div data-rise="" className="mt-[clamp(2.5rem,6vw,5rem)] select-none overflow-hidden" aria-hidden="true">
        <div dir="ltr" translate="no" className="giant-word flex justify-center whitespace-pre pb-[0.04em] text-[11vw]">
          {WORD.split("").map((ch, i) => (
            <span key={i} className="giant-letter">
              {ch}
            </span>
          ))}
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container label flex flex-col justify-between gap-2 py-5 pb-24 text-faint sm:flex-row sm:pb-5">
          <span>{t("footer.rights")}</span>
          <span className="latin force-ltr !leading-normal">{profile.email}</span>
          <span>{t("footer.end")}</span>
        </div>
      </div>
    </footer>
  );
}
