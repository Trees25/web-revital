export type Mensaje = {
    de: "cliente" | "coach";
    texto: string;
};

export type Chat = {
    nombre?: string; // opcional; si no tiene, no se muestra nombre
    mensajes: Mensaje[];
};

export const chats: Chat[] = [
    {
        nombre: "Rodri Tapia",
        mensajes: [
            {
                de: "cliente",
                texto:
                    "Buen día, quería compartirles mi cambio y alentar si se puede, a los que les está costando un poco, llevo 20kg abajo, 10kg de esos 20 los conseguí caminando y tratando de comer mejor el año pasado, con Rami bajamos los otros 10 en 9 semanas, todo esfuerzo tiene recompensa 💪",
            },
        ],
    },
    {
        nombre: "Fernando Garcia",
        mensajes: [
            { de: "coach", texto: "Fer, como te fue con Mile? Poneme al dia jaja" },
            { de: "cliente", texto: "Hola mano!" },
            { de: "cliente", texto: "Excelente jaja" },
            { de: "cliente", texto: "Baje porcentaje graso y aumente músculo 💪" },
            { de: "cliente", texto: "Años entrenando y matándome de hambre para nada..." },
            { de: "cliente", texto: "Vamos muy bien, gracias 🙌" },
        ],
    },
    {
        nombre: "Cris Apablaza",
        mensajes: [
            {
                de: "cliente",
                texto: "Lo puse en práctica, he andado bien, he compensado con fruta y he andado bien.",
            },
            { de: "cliente", texto: "Me compré hasta una balanza" },
            { de: "coach", texto: "Jaja mira los cambios que estás notando" },
            { de: "coach", texto: "Y eso que solo te envié un recurso" },
            { de: "coach", texto: "Ni arrancamos todavía" },
        ],
    },
    {
        nombre: "Rocio Martin",
        mensajes: [
            {
                de: "cliente",
                texto:
                    "Holaaa !!! Che yo nose si he bajado de peso sinceramente peroooo si estoy más enérgica , duermo como una bb toda la noche sin necesidad de querer dormir siesta , no estoy antojada de cosas dulces y siento mejoras en mi resistencia al hacer ejercicios rutinarios",
            },
        ],
    },
    {
        mensajes: [
            { de: "cliente", texto: "Hoy le subi 5 kg mas al hip thrust" },
            { de: "cliente", texto: "Lento" },
            { de: "cliente", texto: "Pero voy" },
            {
                de: "cliente",
                texto:
                    "La verdad me siento super, gane mas fuerza y masa muscular, además me siento más flaca jaja, vamos a ver cómo sale el imbodi con la nutri en dos semanas",
            },
            { de: "coach", texto: "Que geniaaaa, Jajaja créeme que va salir bien" },
        ],
    },
    {
        mensajes: [
            { de: "coach", texto: "Cómo te fue con Mile?" },
            { de: "cliente", texto: "Hola muy bien" },
            { de: "cliente", texto: "Baje grasa visceral .aumente masa muscular" },
            { de: "cliente", texto: "Estoy muy contenta" },
            { de: "coach", texto: "A nivel energía, inflamación, auto estima como te sentís?" },
            { de: "cliente", texto: "Muy bien" },
            { de: "cliente", texto: "Inflamación" },
            { de: "cliente", texto: "Baja" },
            { de: "cliente", texto: "Energía" },
            { de: "cliente", texto: "Muy bien" },
        ],
    },
    {
        mensajes: [
            { de: "coach", texto: "Mientras más vas avanzando va costando más" },
            { de: "cliente", texto: "Obviooo" },
            { de: "cliente", texto: "he andando super Bien" },
            { de: "cliente", texto: "Me siento bien" },
            { de: "cliente", texto: "Tengo más energía" },
        ],
    },
    {
        mensajes: [
            { de: "cliente", texto: "2kg de grasa abajo, 1 de músculo arriba, me siento espectacular 🙌" },
        ],
    },
];