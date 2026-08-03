import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "¿Necesito tarjeta de crédito para probarlo?",
    answer: "No. Podés crear tu cuenta y usar el plan gratuito sin cargar ningún dato de pago.",
  },
  {
    question: "¿Puedo cambiar de plan en cualquier momento?",
    answer: "Sí, podés subir o bajar de plan cuando quieras desde tu panel de configuración, sin penalidades.",
  },
  {
    question: "¿Ofrecen soporte durante la implementación?",
    answer: "Sí, todos los planes incluyen soporte por email y los planes Pro y Enterprise tienen soporte prioritario.",
  },
  {
    question: "¿Mis datos están seguros?",
    answer: "Utilizamos cifrado de extremo a extremo y cumplimos con los estándares de seguridad más exigentes de la industria.",
  },
  {
    question: "¿Puedo cancelar cuando quiera?",
    answer: "Sí, no hay contratos de permanencia. Podés cancelar tu suscripción en cualquier momento desde tu cuenta.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="bg-muted/50 px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Preguntas frecuentes
          </h2>
          <p className="mt-4 text-muted-foreground">
            ¿No encontrás la respuesta que buscás? Escribinos a {" "}
            <a href="mailto:hola@tuproducto.com" className="text-primary underline underline-offset-4">
              hola@tuproducto.com
            </a>
            .
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-border bg-background px-6 py-4 open:pb-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium marker:content-none">
                {faq.question}
                <ChevronDown
                  size={18}
                  className="shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
