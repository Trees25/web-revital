export type Testimonio = {
    nombre: string;
    rol?: string;
    video?: string;
    poster?: string;   // ej: "/testimonios/videos/maria.jpg"
    foto?: string;
    texto?: string;
    ajuste?: "cover" | "contain"; // cover = recorta (default), contain = se ve completa
    posicion?: string; // ej: "top", "center", "50% 20%
};


/*
Si un caso tiene video y quieres mostrar también texto, agrega texto: "..." en el mismo objeto 
y se muestran los dos. Si no quieres video, borra la línea videoId y listo.
*/

export const casosPrincipales: Testimonio[] = [
    { nombre: "Agostina", rol: "Cliente", foto: "/testimonios/Agostina.png", ajuste: "contain" },
    { nombre: "Valentina", rol: "Cliente", foto: "/testimonios/Valentina.jpg", ajuste: "contain" },
    { nombre: "Fernando Garcia", rol: "Cliente", foto: "/testimonios/FernandoGarcia.png", ajuste: "contain" },
    { nombre: "Nahuel Meissl", rol: "Cliente", foto: "/testimonios/NahuelMeissl.png", ajuste: "contain" },
    { nombre: "Marco Rampulla", rol: "Cliente", foto: "/testimonios/MarcoRampullaFrente.png", ajuste: "contain" },
    { nombre: "Leo", rol: "Cliente", foto: "/testimonios/Leo.jpg", ajuste: "contain" },
    { nombre: "Claudio Elizondo", rol: "Cliente", foto: "/testimonios/ClaudioElizondo.png", ajuste: "contain" },
    { nombre: "Cristian Apablaza", rol: "Cliente", foto: "/testimonios/CristianApablaza.png", ajuste: "contain" },
    { nombre: "Ernesto Piere", rol: "Cliente", foto: "/testimonios/ErnestoPiere.png", ajuste: "contain" },
    { nombre: "Tomas", rol: "Cliente", foto: "/testimonios/Tomas.jpg", posicion: "top" },
    { nombre: "Gustavo", rol: "Cliente", foto: "/testimonios/Gustavo.jpg", ajuste: "contain" },
];

export const casosFinales: Testimonio[] = [
    { nombre: "Rodrigo Tapia", rol: "Cliente", video: "/testimonios/videos/rodrigoTapia.mp4", poster: "/testimonios/videos/rodrigoTapia.jpg" },
    { nombre: "Fernando Garcia", rol: "Cliente", video: "/testimonios/videos/fernandoGarcia.mp4", poster: "/testimonios/videos/fernandoGarcia.jpg" },
    { nombre: "Juan Manuel", rol: "Cliente", video: "/testimonios/videos/juanManuel.mp4", poster: "/testimonios/videos/juanManuel.jpg" },
    { nombre: "Alejandro", rol: "Cliente", video: "/testimonios/videos/alejandro.mp4", poster: "/testimonios/videos/alejandro.jpg" },
    { nombre: "Cristian Apablaza", rol: "Cliente", video: "/testimonios/videos/CristianApablaza.mp4", poster: "/testimonios/videos/CristianApablaza.jpg" },
    { nombre: "Cristian", rol: "Cliente", video: "/testimonios/videos/Cristian.mp4", poster: "/testimonios/videos/Cristian.jpg" },
];