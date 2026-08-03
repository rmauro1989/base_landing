import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function CTA() {
  return (
    <section id="cta" className="px-6 py-24">
      <div className="mx-auto max-w-4xl rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground sm:px-16">
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Empezá a usar {siteConfig.name} hoy mismo
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
          Sumate gratis y descubrí por qué cada vez más equipos eligen nuestra plataforma para crecer más rápido.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={`mailto:${siteConfig.email}`}
            className="group inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-medium text-foreground transition-opacity hover:opacity-90"
          >
            {siteConfig.ctaPrimary}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3 text-sm font-medium transition-colors hover:bg-primary-foreground/10"
          >
            Ver precios
          </a>
        </div>
      </div>
    </section>
  );
}
