"use client";

const CALENDLY_URL =
    "https://calendly.com/agustin-olivero1/sesion-de-consultoria-gratuita";

declare global {
    interface Window {
        Calendly?: { initPopupWidget: (opts: { url: string }) => void };
    }
}

export function CtaButton({ className = "" }: { className?: string }) {
    return (
        <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
                // si el script de Calendly cargó, abre el popup; si no, sigue el link normal
                if (window.Calendly) {
                    e.preventDefault();
                    window.Calendly.initPopupWidget({ url: CALENDLY_URL });
                }
            }}
            className={`inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 font-bold text-ink transition hover:brightness-95 active:scale-95 ${className}`}
        >
            Quiero agendar una consultoría gratuita
        </a>
    );
}