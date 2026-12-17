import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "../Reveal";
import { CtaButton } from "../CtaButton";

const preguntas = [
    {
        q: "¿Necesito tener mucho tiempo disponible para conseguir resultados?",
        a: "No. REVITAL está diseñado para personas con agendas exigentes y poco tiempo disponible. Adaptamos la planificación a tus horarios y responsabilidades, priorizando lo que realmente importa para que puedas progresar sin tener que vivir en el gimnasio.",
    },
    {
        q: "¿Qué pasa si tengo semanas en las que trabajo demasiado y no puedo cumplir con el plan?",
        a: "La vida siempre tiene imprevistos, y más aún cuando tenés una agenda y responsabilidades exigentes. Por eso, adaptamos tu plan a tu realidad y diseñamos un Plan Mínimo Viable, pensado para esas semanas caóticas, con la finalidad de que puedas mantener tus hábitos y no retroceder en tu proceso.",
    },
    {
        q: "¿Necesito experiencia previa entrenando?",
        a: "No. El programa se adapta a tu condición física actual, tus conocimientos y tu experiencia. Tanto si estás retomando el entrenamiento como si llevás años entrenando, diseñamos una estrategia acorde a tu punto de partida.",
    },
    {
        q: "¿El plan de entrenamiento y alimentación es personalizado?",
        a: "Sí. Antes de comenzar realizamos un diagnóstico inicial para conocer tus objetivos, horarios, hábitos, preferencias y necesidades. A partir de esa información diseñamos una planificación adaptada a tu realidad.",
    },
    {
        q: "¿Tengo que hacer una dieta estricta o dejar de comer lo que me gusta?",
        a: "No. Buscamos que aprendas a alimentarte mejor sin vivir condicionado por una dieta. Trabajamos con estrategias nutricionales flexibles que puedas incorporar a tu vida cotidiana, contemplando tus preferencias y compromisos sociales.",
    },
    {
        q: "¿Qué tipo de seguimiento voy a recibir?",
        a: "Vas a contar con acompañamiento durante todo el proceso. Evaluamos tu evolución, resolvemos tus dudas y realizamos los ajustes necesarios en función de tus resultados y de los cambios que puedan surgir en tu rutina.",
    },
    {
        q: "¿Cuánto tiempo voy a tardar en ver resultados?",
        a: "Depende de tu punto de partida, tus objetivos, tu constancia y diferentes factores individuales. Nuestro enfoque prioriza el progreso sostenido, evitando soluciones extremas o promesas de resultados inmediatos.",
    },
    {
        q: "¿Qué sucede si tengo que viajar o cambiar mis horarios de trabajo?",
        a: "La planificación contempla que tu rutina puede cambiar. Trabajamos para que tengas herramientas y alternativas que te permitan mantener tus hábitos incluso cuando viajás, tenés reuniones o atravesás semanas más exigentes.",
    },
    {
        q: "¿Qué pasa si no obtengo resultados?",
        a: "Trabajamos bajo contrato legal y ofrecemos una garantía de resultados. Si cumplís con el paso a paso que te brindamos dentro del programa y no obtenés los resultados establecidos, seguimos trabajando con vos sin costo adicional hasta lograrlos, de acuerdo con las condiciones de la garantía.",
    },
    {
        q: "¿Cómo comienzo a trabajar con REVITAL?",
        a: "El primer paso es agendar una consultoría inicial gratuita. Allí conocemos tu situación actual, tus objetivos y las dificultades que estás atravesando. Si nuestro servicio es adecuado para vos, te explicamos cómo podemos ayudarte y cuáles serían los próximos pasos.",
    },
];

export function Faq() {
    return (
        <section className="bg-paper px-4 py-20 text-ink">
            <div className="mx-auto max-w-3xl">
                <Reveal>
                    <h2 className="text-center text-3xl font-black md:text-5xl">
                        Preguntas <span className="rounded-lg bg-brand px-2">frecuentes</span>
                    </h2>
                </Reveal>

                <Reveal delay={0.1}>
                    <Accordion className="mt-12 space-y-3">
                        {preguntas.map((p, i) => (
                            <AccordionItem
                                key={p.q}
                                value={`item-${i}`}
                                className="rounded-xl border border-ink/10 bg-paper px-5 data-[open]:border-brand data-[open]:shadow-md"
                            >
                                <AccordionTrigger className="text-left text-base font-bold hover:no-underline md:text-lg">
                                    {p.q}
                                </AccordionTrigger>
                                <AccordionContent className="text-base text-ink/70">
                                    {p.a}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </Reveal>

                <div className="mt-12 flex justify-center">
                    <CtaButton className="h-14 rounded-full px-8" />
                </div>
            </div>
        </section>
    );
}