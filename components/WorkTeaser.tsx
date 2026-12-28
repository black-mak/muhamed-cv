"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { STUDIO_URL } from "@/lib/data";
import { STAGGER } from "@/lib/motion";
import { sound } from "@/lib/sound";
import { viewTransition } from "@/lib/transition";
import { flushSync } from "react-dom";
import { assetPath } from "@/lib/basePath";
import SectionHead from "./SectionHead";
import { Go } from "./motion/Icon";
import Reveal from "./motion/Reveal";

const Inspector = dynamic(() => import("./Inspector"), { ssr: false });

type Category = "all" | "identity" | "calligraphy" | "apparel";

export type MarkItem = {
  id: string;
  category: Category;
  title: { en: string; ar: string };
  tag: { en: string; ar: string };
  craft: { en: string; ar: string };
  geometry: { en: string; ar: string };
  image: string;
  link: string;
};

const FEATURED_MARKS: MarkItem[] = [
  {
    id: "01",
    category: "apparel",
    title: { en: "1.1 (ONE POINT ONE)", ar: "١.١ — ون بوينت ون" },
    tag: { en: "Visual Identity & Apparel", ar: "هوية بصرية وعلامة أزياء" },
    craft: { en: "Numeric Industrial Grid", ar: "هندسة شبكية عددية" },
    geometry: {
      en: "Based on a 1:1 modular matrix with strict 90° and 45° cuts, engineered for embroidery and silicone labeling.",
      ar: "مبني على مصفوفة عددية معيارية ١:١ بزوايا ٤٥° و٩٠° مصممة خصيصاً للتطريز والوسم السيليكوني على الأقمشة.",
    },
    image: assetPath("/images/work/one-point-one-thumb.png"),
    link: `${STUDIO_URL}/work/one-point-one`,
  },
  {
    id: "02",
    category: "identity",
    title: { en: "BLACK MAK®", ar: "بلاك ماك" },
    tag: { en: "Studio Visual Identity & System", ar: "الهوية البصرية ونظام الاستوديو" },
    craft: { en: "45° Precision Facets", ar: "شطفات زاوية ٤٥° دقيقة" },
    geometry: {
      en: "Constructed with dual 45° apex bisectors and a centered monogram cavity, calibrated for metallic facade signs.",
      ar: "تشييد معماري عبر منصفات زوايا ٤٥° علوية وتجويف مونوغرامي مركزي، موزون للافتات الواجهات المعمارية المعدنية.",
    },
    image: assetPath("/images/work/black-mak-thumb.jpg"),
    link: `${STUDIO_URL}/work/black-mak-identity`,
  },
  {
    id: "03",
    category: "calligraphy",
    title: { en: "MAKEEN", ar: "مَـكِـيـنْ" },
    tag: { en: "Arabic Calligraphy & Wordmark", ar: "خط عربي حر ولوجوتايب" },
    craft: { en: "Fluid Kinetic Stroke", ar: "ضربة فرشاة حرة وانسيابية" },
    geometry: {
      en: "Freehand kinetic calligraphic script harmonized with modern baseline anchor, achieving high-end editorial gravity.",
      ar: "خط عربي حر بضربة فرشاة ديناميكية متوافقة مع خط ارتكاز حديث تمنح العلامة وقاراً فخماً في النشر والمطبوعات.",
    },
    image: assetPath("/images/work/makeen-thumb.jpg"),
    link: `${STUDIO_URL}/work/makeen`,
  },
  {
    id: "04",
    category: "calligraphy",
    title: { en: "CALLIGRAPHY WORK", ar: "أعمال الخط العربي" },
    tag: { en: "Contemporary Arabic Letterforms", ar: "كاليجرافي وتكوينات خطية معاصرة" },
    craft: { en: "Classical & Modern Fusion", ar: "مزيج بين الأصالة والحداثة" },
    geometry: {
      en: "A dual-paradigm study merging classical Thuluth anatomy with contemporary typographic reduction.",
      ar: "دراسة ثنائية تمزج بين تشريح خط الثلث الكلاسيكي والاختزال الهندسي التيبوغرافي المعاصر.",
    },
    image: assetPath("/images/work/calligraphy-thumb.jpg"),
    link: `${STUDIO_URL}/work/calligraphi-works`,
  },
  {
    id: "05",
    category: "identity",
    title: { en: "LOGOS — VOL. I", ar: "مجموعة الشعارات — المجلد الأول" },
    tag: { en: "Monograms & Symbolic Marks", ar: "شعارات رمزية ومونوغرام" },
    craft: { en: "Symbolic Reduction", ar: "اختزال رمزي استراتيجي" },
    geometry: {
      en: "Geometric reduction to primary vectors, ensuring zero loss of legibility at 16px digital rendering.",
      ar: "اختزال هندسي إلى المتجهات الأساسية يضمن عدم فقدان أي وضوح عند العرض الرقمي بحجم ١٦ بكسل.",
    },
    image: assetPath("/images/work/vol1-thumb.jpg"),
    link: `${STUDIO_URL}/work/logos-vol-1`,
  },
  {
    id: "06",
    category: "identity",
    title: { en: "LOGOS — VOL. II", ar: "مجموعة الشعارات — المجلد الثاني" },
    tag: { en: "Editorial Logotypes & Wordmarks", ar: "لوجوتايب وكلمات شعارية" },
    craft: { en: "High-Contrast Geometry", ar: "هندسة بصرية حادة التباين" },
    geometry: {
      en: "High-contrast stroke weighting paired with customized ligatures, built for editorial authority.",
      ar: "سماكات خطوط حادة التباين مقترنة بتركيبات حروف مخصصة تمنح حضوراً مؤسسياً رفيعاً.",
    },
    image: assetPath("/images/work/vol2-thumb.jpg"),
    link: `${STUDIO_URL}/work/logos-vol-2`,
  },
];

const CATEGORIES: { id: Category; label: { en: string; ar: string } }[] = [
  { id: "all", label: { en: "All Works", ar: "جميع الأعمال" } },
  { id: "identity", label: { en: "Identity Systems", ar: "أنظمة الهوية" } },
  { id: "calligraphy", label: { en: "Arabic Calligraphy", ar: "الخط العربي" } },
  { id: "apparel", label: { en: "Apparel & Lifestyle", ar: "الأزياء ونمط الحياة" } },
];

export default function WorkTeaser() {
  const { lang, pick } = useI18n();
  const ar = lang === "ar";
  const [filter, setFilter] = useState<Category>("all");
  const [mark, setMark] = useState<MarkItem | null>(null);
  const close = useCallback(() => setMark(null), []);

  return (
    <section id="selected-work" className="section border-t border-line">
      <div className="container">
        <SectionHead
          index={ar ? "نبذة من الأعمال" : "Selected marks"}
          title={ar ? "أثر العلامة في الواقع." : "Proof in the mark."}
          note={
            ar
              ? "نماذج مختارة من الشعارات والخط العربي الحر المصممة لتعيش على الورق والشاشة واللافتات، بهندسة بصرية مقاومة للزمن."
              : "A curated preview of identities engineered to survive from a 16px favicon to a facade sign."
          }
        />

        <div className="no-print mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={filter === c.id}
              onClick={() => {
                sound.click("soft");
                viewTransition(() => flushSync(() => setFilter(c.id)));
              }}
              className="chip"
            >
              {pick(c.label)}
              {c.id === "all" ? <span className="opacity-70">{FEATURED_MARKS.length}</span> : null}
            </button>
          ))}
        </div>

        <ul className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_MARKS.filter((m) => filter === "all" || m.category === filter).map((m, i) => (
            <Reveal as="li" key={m.id} delay={(i % 3) * STAGGER.item} className="print-avoid-break">
              <button
                type="button"
                data-cursor="zoom"
                onClick={() => {
                  sound.click("pop");
                  setMark(m);
                }}
                aria-label={`${pick(m.title)}, ${ar ? "فحص معماري" : "Inspect Grid"}`}
                className="group block w-full text-start"
              >
                <div data-tilt className="overflow-hidden bg-surface">
                  <Image
                    src={m.image}
                    alt=""
                    width={800}
                    height={600}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <h3 className="t-3 mt-4">{pick(m.title)}</h3>
                <p className="mt-1 text-muted">{pick(m.tag)}</p>
                <p className="mt-1 text-[0.95rem] text-faint">{pick(m.craft)}</p>
              </button>
            </Reveal>
          ))}
        </ul>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line pt-5">
          <p className="text-muted">
            {ar ? "٥٠+ علامة تجارية منجزة منذ ٢٠١٤" : "50+ identity systems delivered since 2014"}
          </p>
          <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" onClick={() => sound.click("crisp")} className="link">
            {ar ? "استكشف أرشيف الاستوديو الكامل" : "Explore full archive in Studio"}
            <Go />
          </a>
        </div>
      </div>
      <Inspector mark={mark} onClose={close} />
    </section>
  );
}
