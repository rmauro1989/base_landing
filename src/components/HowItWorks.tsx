const steps = [
  {
    number: "01",
    title: "Creá tu cuenta",
    description: "Registrate en menos de un minuto, sin necesidad de tarjeta de crédito.",
  },
  {
    number: "02",
    title: "Configurá tu espacio",
    description: "Personalizá el producto según las necesidades de tu equipo y conectá tus herramientas.",
  },
  {
    number: "03",
    title: "Empezá a crecer",
    description: "Usá los datos y automatizaciones para tomar mejores decisiones desde el día uno.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-muted/50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Empezá en tres pasos simples
          </h2>
          <p className="mt-4 text-muted-foreground">
            Sin curva de aprendizaje eterna. Estás operando en minutos, no semanas.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="relative">
              <span className="text-5xl font-semibold text-primary/20">{step.number}</span>
              <h3 className="mt-4 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
