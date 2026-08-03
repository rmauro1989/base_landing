export function Testimonial() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-2xl font-medium tracking-tight text-balance sm:text-3xl">
          &ldquo;Reemplazamos tres herramientas distintas por esta plataforma y nuestro equipo
          ahorra más de diez horas por semana. La implementación fue increíblemente simple.&rdquo;
        </p>

        <div className="mt-8 flex items-center justify-center gap-3">
          <div className="h-12 w-12 rounded-full bg-muted" />
          <div className="text-left">
            <p className="text-sm font-semibold">Nombre Apellido</p>
            <p className="text-sm text-muted-foreground">Cargo, Empresa</p>
          </div>
        </div>
      </div>
    </section>
  );
}
