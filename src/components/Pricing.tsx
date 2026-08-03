import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "/mes",
    description: "Para probar el producto y proyectos personales.",
    features: ["1 usuario", "3 proyectos activos", "Soporte por email", "Analíticas básicas"],
    cta: "Empezar gratis",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/mes",
    description: "Para equipos que necesitan escalar rápido.",
    features: [
      "Hasta 10 usuarios",
      "Proyectos ilimitados",
      "Soporte prioritario",
      "Analíticas avanzadas",
      "Integraciones personalizadas",
    ],
    cta: "Probar 14 días gratis",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "A medida",
    period: "",
    description: "Para organizaciones con necesidades específicas.",
    features: [
      "Usuarios ilimitados",
      "SLA dedicado",
      "Onboarding personalizado",
      "Seguridad avanzada (SSO, SAML)",
      "Gerente de cuenta dedicado",
    ],
    cta: "Hablar con ventas",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Precios simples y transparentes
          </h2>
          <p className="mt-4 text-muted-foreground">
            Empezá gratis y escalá a medida que tu equipo crece. Sin costos ocultos.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-2xl border p-8 ${
                plan.highlighted
                  ? "border-primary bg-primary/5 shadow-lg shadow-primary/10"
                  : "border-border"
              }`}
            >
              {plan.highlighted && (
                <span className="mb-4 w-fit rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                  Más popular
                </span>
              )}
              <h3 className="font-semibold">{plan.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-semibold tracking-tight">{plan.price}</span>
                <span className="text-sm text-muted-foreground">{plan.period}</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{plan.description}</p>

              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`mt-8 rounded-full px-5 py-2.5 text-center text-sm font-medium transition-opacity hover:opacity-90 ${
                  plan.highlighted
                    ? "bg-primary text-primary-foreground"
                    : "border border-border"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
