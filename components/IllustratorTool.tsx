"use client";

import { useI18n } from "@/lib/i18n";
import SectionHead from "./SectionHead";
import Reveal from "./motion/Reveal";

interface FeatureModule {
  id: string;
  tagEn: string;
  tagAr: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  specEn: string;
  specAr: string;
}

const MODULES: FeatureModule[] = [
  {
    id: "grids",
    tagEn: "VECTOR GEOMETRY",
    tagAr: "هندسة المتجهات",
    titleEn: "Logo Construction Grids",
    titleAr: "شبكات بناء الشعارات الهندسية",
    descEn:
      "Generates mathematically flawless construction grids, 45° angle bisectors, apex tangent lines, and optical circle boundaries directly on dedicated layers.",
    descAr:
      "توليد شبكات بناء هندسية دقيقة بدقة متناهية، تشمل منصفات الزوايا 45 درجة وخطوط المماس والدوائر البصرية على طبقات مخصصة ومنظمة.",
    specEn: "Layer: BK_Grid · Pure ExtendScript Vector Math · Sub-pixel Alignment",
    specAr: "طبقة مخصصة: BK_Grid · حسابات متجهات ExtendScript دقيقة · محاذاة فائقة",
  },
  {
    id: "presentation",
    tagEn: "EXECUTIVE DECKS",
    tagAr: "العروض التقديمية",
    titleEn: "Logo Presentations",
    titleAr: "عروض الشعار التقديمية",
    descEn:
      "Automates client-ready presentation artboards with contrast stress-testing, responsive scale validation, and editorial context framing.",
    descAr:
      "أتمتة ألواح العرض التقديمي الفاخرة للعملاء بنقرة واحدة، مع اختبارات التباين والوضوح والرسوخ البصري في مختلف الأحجام والمساحات.",
    specEn: "Artboards: 16:9 4K Decks · Contrast Ratios · Dark/Paper Contexts",
    specAr: "ألواح عمل: شاشات عريضة 4K · اختبارات التباين · بيئات داكنة ومطبوعة",
  },
  {
    id: "guidelines",
    tagEn: "BRAND IDENTITY SYSTEM",
    tagAr: "أنظمة الهوية",
    titleEn: "Professional Brand Guidelines",
    titleAr: "براند جايدلاين احترافي شامل",
    descEn:
      "Compiles mathematical clear-space rules, minimum reproduction thresholds, Pantone/CMYK/RGB/HEX color codes, and locked typographic scales.",
    descAr:
      "توليد فوري لدليل استخدام الشعار الشامل، متضمناً مسافات الأمان الرياضية والحد الأدنى للطباعة ورموز الألوان وقواعد الطباعة المتوازنة.",
    specEn: "Outputs: Multi-page Vector PDF Guide · Color Systems · Exclusion Zones",
    specAr: "المخرجات: دليل PDF متجهات احترافي · أنظمة الألوان · مناطق الحماية",
  },
  {
    id: "export",
    tagEn: "BATCH PACKAGING",
    tagAr: "تصدير الملفات",
    titleEn: "Organized Export Packages",
    titleAr: "حزم تصدير منظمة للملفات",
    descEn:
      "One-click batch export packaging across vector (AI, EPS, SVG, PDF) and optimized raster (PNG24, WebP) formats structured in professional folder taxonomies.",
    descAr:
      "تصدير دفعي منظم بضغطة زر واحدة لكافة ملفات الشعار بالصيغ الطباعية والرقمية (AI, EPS, SVG, PDF, PNG24, WebP) مقسمة في مجلدات تنفيذية احترافية.",
    specEn: "Taxonomy: Print/Digital · Monochrome/Color · Dark/Light Asset Bundles",
    specAr: "الهيكلة: طباعة / رقمي · أحادي / ألوان · حزم أصول متكاملة للعميل",
  },
];

const STATEMENT = {
  en: "I'm currently developing an extension that works as an automation tool for Adobe Illustrator, built for brand and visual identity designers. It saves a great deal of time with a single click, generating precise logo construction grids, logo presentations, professional brand guidelines, and organized logo export packages with exceptional accuracy. It doesn't just save hours of work on every project; it gives the results a refined, signature look, while keeping the designer in complete control of their creativity.",
  ar: "إنني أعمل حالياً على تطوير إكستنشن (Extension) تعمل كأتوميشن لبرنامج Adobe Illustrator، مخصصة لمصممي الهويات البصرية (Visual Identity)، وتوفّر الكثير من الوقت بنقرة واحدة؛ إذ تولّد بدقة شبكات بناء الشعارات (Logo Grids)، وعروض الشعار التقديمية (Logo Presentation)، وبراند جايدلاين احترافياً (Brand Guidelines)، إضافةً إلى حزم تصدير منظّمة لملفات الشعارات بدقة شديدة. ولا تكتفي الإكستنشن بتوفير ساعات من العمل في كل مشروع، بل تمنح النتائج طابعاً راقياً وبصمة خاصة، مع إبقاء المصمم متحكماً بالكامل في إبداعه.",
};

const SPECS = [
  ["Host Engine", "Adobe Illustrator CC 2021–2026"],
  ["Runtime", "Chromium CEP 11 / ES3 ExtendScript"],
  ["Execution", "Single-Click Deterministic Run"],
  ["Preservation", "Zero Destruction / Non-destructive"],
  ["Status", "Private alpha active"],
];

export default function IllustratorTool() {
  const { lang, pick } = useI18n();
  const ar = lang === "ar";

  return (
    <section id="proprietary-tooling" className="section border-t border-line bg-surface">
      <div className="container">
        <SectionHead
          size="t-2"
          index={ar ? "البحث والتطوير وأدوات العمل المبتكرة" : "R&D & Proprietary Tooling"}
          title={ar ? "أتوميشن احترافي لبرنامج Adobe Illustrator" : "Adobe Illustrator Automation Extension"}
        >
          <p className="font-bold">{ar ? "قيد التطوير المتقدم" : "In active development"}</p>
        </SectionHead>

        <div className="grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-12">
          <Reveal as="figure" className="lg:col-span-7">
            <blockquote className="max-w-[62ch] text-[clamp(0.95rem,1.15vw,1.0625rem)] font-normal leading-[1.7] text-ink/90">{pick(STATEMENT)}</blockquote>
            <figcaption className="mt-4 text-[0.875rem] text-muted">
              {ar ? "بيان المطور والمصمم — محمد علاء" : "Developer & designer statement — Muhamed Alaa"}
            </figcaption>
          </Reveal>
          <Reveal className="lg:col-span-5">
            <dl dir="ltr" className="latin border-t border-line text-[0.9rem] !leading-normal">
              {SPECS.map(([k, v]) => (
                <div key={k} className="flex flex-wrap justify-between gap-x-6 border-b border-line py-2.5">
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-bold">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <ul className="mt-[clamp(2.5rem,5vw,4rem)] grid grid-cols-1 gap-x-12 md:grid-cols-2">
          {MODULES.map((m) => (
            <Reveal as="li" key={m.id} className="print-avoid-break border-t border-line-strong py-6">
              <p className="label text-faint">{ar ? m.tagAr : m.tagEn}</p>
              <h3 className="mt-2 text-[clamp(1.125rem,1.4vw,1.3rem)] font-bold leading-snug tracking-[-0.01em]">{ar ? m.titleAr : m.titleEn}</h3>
              <p className="mt-2 max-w-[58ch] text-[0.95rem] leading-relaxed text-muted">{ar ? m.descAr : m.descEn}</p>
              <p className="mt-2.5 max-w-[58ch] text-[0.85rem] leading-relaxed text-faint">{ar ? m.specAr : m.specEn}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
