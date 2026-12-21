"use client";
import { Reveal } from "../Reveal";
import { chats } from "@/data/chats";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

export function PruebasChat() {
    return (
        <section className="bg-neutral-100 px-4 py-16 text-ink md:py-20">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <h2 className="text-center text-xl font-black md:text-4xl">
                        Lo que nos cuentan{" "}
                        <span className="rounded-lg bg-brand px-2 [box-decoration-break:clone]">
                            nuestros clientes
                        </span>
                    </h2>
                </Reveal>

                <Reveal delay={0.1}>
                    <div className="relative mt-12 md:px-10">
                        <Carousel opts={{ align: "start", loop: false }}>
                            <CarouselContent className="-ml-4">
                                {chats.map((c, i) => (
                                    <CarouselItem
                                        key={i}
                                        className="basis-[85%] pl-4 sm:basis-1/2 lg:basis-1/3"
                                    >
                                        <article className="flex h-full flex-col rounded-2xl bg-[#0b141a] p-4 shadow-lg">
                                            {c.nombre && (
                                                <p className="mb-3 text-sm font-semibold text-brand">
                                                    {c.nombre}
                                                </p>
                                            )}
                                            <div className="flex flex-1 flex-col justify-center gap-1.5">
                                                {c.mensajes.map((m, j) => (
                                                    <p
                                                        key={j}
                                                        className={`max-w-[88%] rounded-xl px-3 py-2 text-[15px] leading-snug text-white ${m.de === "coach"
                                                            ? "self-end rounded-tr-sm bg-[#005c4b]"
                                                            : "self-start rounded-tl-sm bg-[#202c33]"
                                                            }`}
                                                    >
                                                        {m.texto}
                                                    </p>
                                                ))}
                                            </div>
                                        </article>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>

                            <CarouselPrevious className="hidden border-0 bg-brand text-ink hover:bg-brand/90 md:flex md:-left-12" />
                            <CarouselNext className="hidden border-0 bg-brand text-ink hover:bg-brand/90 md:flex md:-right-12" />
                        </Carousel>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}