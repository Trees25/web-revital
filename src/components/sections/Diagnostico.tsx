"use client";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "../Reveal";
import { CtaButton } from "../CtaButton";
import { VideoPlayer } from "../VideoPlayer";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    type CarouselApi,
} from "@/components/ui/carousel";

const items = [
    {
        titulo: "Paso 1: Diagnóstico inicial",
        descripcion: "Primero conocemos tu realidad. Completamos un formulario para conocer tus objetivos, horarios, responsabilidades, hábitos, experiencia y dificultades actuales. Analizamos tu contexto para identificar qué necesitás y diseñar un plan de acción personalizado, eficiente y fácil de mantener en el tiempo.",
        video: "/diagnostico/Diagnostico.mp4",
        poster: "/diagnostico/Diagnostico.jpg",
    },
    {
        titulo: "Paso 2: Plan de acción",
        descripcion: "Diseñamos tu estrategia y te mostramos el camino. Con toda la información de tu diagnóstico, desarrollamos un plan personalizado de entrenamiento, nutrición y hábitos, adaptado a tus objetivos, horarios y responsabilidades.",
        video: "/diagnostico/PlanAccion.mp4",
        poster: "/diagnostico/PlanAccion.jpg",
    },
    {
        titulo: "Paso 3: Acompañamiento",
        descripcion: "No estás solo durante el proceso. Te acompañamos durante todo el camino, monitoreando tu evolución, evaluando tus resultados y realizando los ajustes necesarios para que sigas progresando. Vas a contar con seguimiento personalizado, resolución de dudas y herramientas para superar los obstáculos que puedan aparecer en tu día a día.",
        video: "/diagnostico/Acompañamiento.mp4",
        poster: "/diagnostico/Acompañamiento.jpg",
    },
];


export function Diagnostico() {
    const [api, setApi] = useState<CarouselApi>();
    const [actual, setActual] = useState(0);
    const seccion = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!api) return;
        const onSelect = () => {
            setActual(api.selectedScrollSnap());
            // al cambiar de paso, pausa los videos de esta sección
            seccion.current?.querySelectorAll("video").forEach((v) => v.pause());
        };
        api.on("select", onSelect);
        return () => {
            api.off("select", onSelect);
        };
    }, [api]);

    const paso = items[actual];

    return (
        <section ref={seccion} className="bg-ink px-4 py-12 text-paper md:py-10">
            <div className="mx-auto max-w-4xl">
                <Reveal>
                    <h2 className="text-center text-xl font-black md:text-4xl">
                        Así es tu <span className="text-brand">diagnóstico inicial</span>
                    </h2>
                    <p className="mx-auto mt-3 max-w-2xl text-center text-paper/70">
                        Esto es lo que vas a recibir en tu consultoría gratuita.
                    </p>
                </Reveal>

                {/* pestañas */}
                <div className="mt-6 flex justify-center gap-2">
                    {items.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => api?.scrollTo(i)}
                            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${i === actual
                                ? "bg-brand text-ink"
                                : "bg-paper/10 text-paper/70 hover:bg-paper/20"
                                }`}
                        >
                            Paso {i + 1}
                        </button>
                    ))}
                </div>

                <Reveal delay={0.1}>
                    <div className="mt-6 flex flex-col items-center gap-6 md:flex-row md:justify-center md:gap-14">
                        {/* video: el ancho sale del alto de la pantalla */}
                        <div className="w-[clamp(220px,calc((100dvh-260px)*9/16),360px)] md:w-[clamp(220px,calc((100dvh-215px)*9/16),430px)]">                            <Carousel setApi={setApi} opts={{ align: "start", loop: false }}>
                            <CarouselContent className="-ml-4">
                                {items.map(({ titulo, video, poster }) => (
                                    <CarouselItem key={titulo} className="basis-full pl-4">
                                        <div className="rounded-3xl border border-brand/30 p-2 shadow-[0_0_60px_-15px] shadow-brand/40">
                                            <VideoPlayer src={video} poster={poster} title={titulo} />
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                        </Carousel>
                        </div>

                        {/* texto del paso actual + botón (a la izquierda en PC) */}
                        <div className="max-w-sm text-center md:order-first md:max-w-xs md:text-left">
                            <h3 className="text-lg font-bold text-brand md:text-2xl">{paso.titulo}</h3>
                            <p className="mt-2 text-sm text-paper/70 md:text-base">{paso.descripcion}</p>
                            {/* <div className="mt-6 flex justify-center md:justify-start">
                                <CtaButton className="h-14 rounded-full px-8" />
                            </div> <- es el boton para agendar consultoria, se puede sacar o poner segun lo que quiera el cliente*/}
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}