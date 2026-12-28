import Link from "next/link";
import { Go } from "@/components/motion/Icon";

export const metadata = {
  title: "404 — Muhamed Alaa | BLACK-MAK®",
};

// 404 in the CV's voice — quiet, typographic, one door back home.
export default function NotFound() {
  return (
    <section className="container flex min-h-[100svh] flex-col items-center justify-center gap-8 text-center">
      <span className="label text-faint">404 / PAGE NOT FOUND</span>

      <h1 className="display t-1 settle">
        This page<br />
        <em>isn&apos;t on the résumé.</em>
      </h1>

      <p className="lede max-w-[42ch]">
        The address you followed doesn&apos;t exist — but the person behind
        the practice does.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link href="/" className="btn btn-light">
          <span>Back to the CV</span>
          <Go />
        </Link>
        <a
          href="https://black-mak.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          <span>Visit the studio</span>
          <Go />
        </a>
      </div>
    </section>
  );
}
