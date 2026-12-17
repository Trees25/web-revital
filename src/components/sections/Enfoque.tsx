import { Reveal } from "../Reveal";

export function Enfoque() {
    return (
        <section className="bg-ink px-4 py-16 text-paper md:py-24">
            <Reveal>
                <div className="mx-auto max-w-3xl text-center">
                    <p className="text-xl font-bold leading-snug md:text-3xl">
                        No buscamos que entrenes más horas ni que sigas dietas imposibles.
                    </p>
                    <p className="mt-6 text-lg text-paper/80 md:text-xl">
                        Buscamos que aprendas a organizarte, entrenes con propósito, mejores tu
                        alimentación y consigas{" "}
                        <span className="font-semibold text-brand">
                            resultados que puedas mantener a largo plazo
                        </span>
                        .
                    </p>
                </div>
            </Reveal>
        </section>
    );
}