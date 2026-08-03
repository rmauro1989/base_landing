import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center blur-3xl"
        aria-hidden
      >
        <div className="h-72 w-[36rem] rounded-full bg-primary/20" />
      </div>

      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-sm text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Nuevo: probá la versión beta gratis
        </span>

        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
          {siteConfig.tagline}
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-muted-foreground text-balance">
          {siteConfig.description}
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#cta"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            {siteConfig.ctaPrimary}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-muted"
          >
            {siteConfig.ctaSecondary}
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 size={16} className="text-accent" /> Sin tarjeta de crédito
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 size={16} className="text-accent" /> Configuración en 5 minutos
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 size={16} className="text-accent" /> Cancelá cuando quieras
          </span>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-5xl">
        <div className="aspect-video w-full rounded-xl border border-border bg-muted shadow-2xl shadow-black/5 flex items-center justify-center">
          <span className="text-sm text-muted-foreground">
            Screenshot / demo de tu producto
          </span>
        </div>
      </div>
    </section>
  );
}
