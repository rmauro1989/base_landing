const logos = ["Acme", "Globex", "Initech", "Umbrella", "Soylent", "Hooli"];

export function LogoCloud() {
  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-sm text-muted-foreground">
          Empresas que ya confían en {"{tu producto}"}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-6">
          {logos.map((logo) => (
            <div
              key={logo}
              className="flex items-center justify-center rounded-lg border border-border/60 py-4 text-sm font-medium text-muted-foreground/70"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
