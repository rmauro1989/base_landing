import { Zap, ShieldCheck, BarChart3, Layers, Clock, Users } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Configuración instantánea",
    description: "Integrá el producto en minutos, sin equipos de infraestructura ni configuraciones complejas.",
  },
  {
    icon: ShieldCheck,
    title: "Seguridad de nivel empresarial",
    description: "Cifrado de extremo a extremo y cumplimiento con los estándares de la industria desde el primer día.",
  },
  {
    icon: BarChart3,
    title: "Métricas en tiempo real",
    description: "Dashboards claros que te muestran exactamente qué está funcionando y qué no.",
  },
  {
    icon: Layers,
    title: "Se integra con tu stack",
    description: "Conectá las herramientas que ya usás sin reescribir una sola línea de código.",
  },
  {
    icon: Clock,
    title: "Soporte 24/7",
    description: "Un equipo humano disponible para ayudarte cuando lo necesites, no un chatbot genérico.",
  },
  {
    icon: Users,
    title: "Pensado para equipos",
    description: "Roles, permisos y colaboración en tiempo real para que todo tu equipo trabaje alineado.",
  },
];

export function Features() {
  return (
    <section id="features" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Todo lo que necesitás, en un solo lugar
          </h2>
          <p className="mt-4 text-muted-foreground">
            Reemplazá cinco herramientas distintas por una sola plataforma diseñada para que tu equipo avance más rápido.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-xl border border-border p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon size={20} />
              </div>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
