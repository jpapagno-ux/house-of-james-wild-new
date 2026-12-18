import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { isBuilt } from "@/lib/routes";

// A record card. The photograph is shown clean: no colour wash over it (James, 17 Dec 2026: "get rid of the photo tints
// and the red photo tints"); only a low ink fade sits behind the name so it reads. The body is white. The card keeps its
// pathway in small marks only: the 3px top tab, the dot on the pathway tag, the eyebrow and the arrow.

export type ToneCardProps = { name: string; id?: string; line?: string; image: { url: string; alt: string }; href: string; eyebrow?: string; accent?: string; pathway?: string };

export default function ToneCard({ name, id, line, image, href, eyebrow, accent, pathway }: ToneCardProps) {
  const a = accent ?? "var(--tone-path, #2E2B28)";
  const body = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden bg-mist">
        <Image src={image.url} alt={image.alt} fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[38%]" style={{ background: "linear-gradient(to top, rgba(26,24,22,.62) 0%, rgba(26,24,22,.28) 55%, transparent 100%)" }} />
        {pathway && <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 bg-white/92 px-2 py-1 text-[10px] tracking-[0.16em] uppercase text-[#2E2B28]"><span aria-hidden="true" className="w-[6px] h-[6px] rounded-full" style={{ background: a }} />{pathway}</span>}
        <h3 className="absolute left-4 right-4 bottom-3 ledger-display text-[1.55rem] leading-tight text-white [text-shadow:0_1px_12px_rgba(0,0,0,.35)]">{name}</h3>
      </div>
      <div className="flex flex-col flex-1 p-4 md:p-5 bg-white">
        {eyebrow && <p className="text-[11px] tracking-[0.16em] uppercase font-mono leading-relaxed" style={{ color: a }}>{eyebrow}</p>}
        {line && <p className="mt-2 text-[15px] leading-snug text-[#2E2B28]">{line}</p>}
        <p className="mt-auto pt-4 flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] tracking-[0.08em] ledger-muted">{id}</span>
          <span aria-hidden="true" className="inline-flex items-center justify-center w-9 h-9 border transition-colors group-hover:text-white" style={{ borderColor: a, color: a, ["--a" as string]: a }}><ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.6} /></span>
        </p>
      </div>
    </>
  );
  const cls = "jw-tone-card group h-full flex flex-col border overflow-hidden transition-shadow duration-300 hover:shadow-[0_14px_30px_-18px_rgba(26,24,22,.55)]";
  const style = { borderColor: `color-mix(in srgb, ${a} 30%, #DCD7D0)`, borderTop: `3px solid ${a}`, ["--a" as string]: a } as React.CSSProperties;
  return isBuilt(href) ? <Link href={href} className={cls} style={style}>{body}</Link> : <article className={cls} style={style}>{body}</article>;
}
