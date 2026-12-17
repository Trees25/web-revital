"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="relative overflow-hidden bg-ink text-paper">
            <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-ink"
            />

            <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 pb-10 pt-10 text-center md:pb-14 md:pt-16">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <Image
                        src="/logo.png"
                        alt="Revital90"
                        width={400}
                        height={400}
                        priority
                        className="h-auto w-48 md:w-72"
                    />
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className="mt-10 break-words text-2xl font-black leading-tight tracking-tight md:text-4xl"
                >
                    Tu trabajo ocupa gran parte de tu día y tu físico es quien paga.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="mt-6 max-w-2xl text-lg text-paper/75 md:text-xl"
                >
                    <span className="font-bold text-brand">REVITAL 90</span>, un método diseñado para
                    profesionales que quieren recuperar su físico, mejorar su energía y construir
                    hábitos que puedan mantener, incluso con una agenda exigente.
                </motion.p>
            </div>
        </section>
    );
}