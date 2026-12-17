import { Check } from "lucide-react";
import { Reveal } from "../Reveal";
import { CtaButton } from "../CtaButton";

const situaciones = [
    "Empezás a entrenar con motivación, pero después de unas semanas perdés la constancia.",
    "Tu trabajo termina ocupando el tiempo que habías destinado para entrenar.",
    "Pasás muchas horas sentado/a y sentís que tu condición física está empeorando.",
    "Comés lo que podés, cuando podés, sin una estrategia clara.",
    "Te cuesta bajar la grasa abdominal y recuperar la masa muscular.",
    "Sabés lo que tenés que hacer, pero te cuesta llevarlo a la práctica.",
    "Te sentís sin energía hace mucho.",
    "Entrenás, pero dependés del azar, sin claridad ni planificación alguna.",
];

export function Problema() {
    return (
        <section className="bg-paper px-4 py-16 text-ink md:py-24">
            <div className="mx-auto max-w-3xl">
                <Reveal>
                    <h2 className="break-words text-center text-xl leading-relaxed md:text-3xl md:leading-relaxed">
                        Nunca te faltó disciplina.{" "}
                        <span className="rounded-lg bg-brand px-2 [box-decoration-break:clone]">
                            Te faltó un sistema claro
                        </span>
                        , que se adapte a tus horarios, contexto y objetivos.
                    </h2>
                    <p className="mt-8 text-center text-lg text-ink/75">
                        Trabajás muchas horas, tenés responsabilidades, reuniones, compromisos y poco
                        tiempo para vos.
                    </p>
                    <p className="mt-4 text-center text-lg text-ink/75">
                        Sabés que necesitás entrenar y alimentarte mejor, pero cada vez que intentás
                        organizarte, terminás abandonando por falta de tiempo, cansancio o falta de
                        planificación.
                    </p>
                </Reveal>

                <Reveal delay={0.1}>
                    <div className="mt-14 rounded-3xl bg-ink p-6 text-paper md:p-10">
                        <h3 className="text-center text-lg leading-relaxed md:text-2xl md:leading-relaxed">
                            Si te pasa al menos 2 de estas situaciones, llegaste al lugar indicado:
                        </h3>
                        <ul className="mt-8 space-y-4">
                            {situaciones.map((s) => (
                                <li key={s} className="flex items-start gap-3">
                                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-ink">
                                        <Check className="h-4 w-4" strokeWidth={3} />
                                    </span>
                                    <span className="text-base text-paper/85 md:text-lg">{s}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Reveal>

                <div className="mt-12 flex flex-col items-center">
                    <CtaButton className="h-14 rounded-full px-8 text-center" />
                </div>
            </div>
        </section>
    );
}