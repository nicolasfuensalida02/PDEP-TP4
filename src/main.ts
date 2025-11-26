// Tp 4 Programacion funcional

type Estado = "Pendiente" | "En Curso" | "Terminada" | "Cancelada";
type Dificultad = "Fácil" | "Medio" | "Difícil";

interface Tarea {
    titulo: string;
    descripcion?: string;
    estado: Estado;
    creacion: Date;
    ultimaEdicion: Date;
    vencimiento?: Date;
    dificultad: Dificultad;
}


const crearTarea = (
    titulo: string,
    descripcion: string = "",
    estado: Estado = "Pendiente",
    dificultad: Dificultad = "Fácil",
    vencimiento?: Date
): Tarea => {
    const fecha = new Date();
    return Object.freeze({
        titulo,
        descripcion,
        estado,
        creacion: fecha,
        ultimaEdicion: fecha,
        vencimiento,
        dificultad,
    });
};

const agregarTarea = (lista: Tarea[], tarea: Tarea): Tarea[] => [...lista, tarea];

// Filtrar tareas por estado
const filtrarPorEstado = (lista: Tarea[], estado: Estado): Tarea[] =>
    lista.filter((t) => t.estado === estado);

// Actualizar tarea sin mutar la original
const actualizarTarea = (lista: Tarea[], titulo: string, cambios: Partial<Tarea>): Tarea[] =>
    lista.map((t) =>
        t.titulo === titulo
            ? Object.freeze({ ...t, ...cambios, ultimaEdicion: new Date() })
            : t
    );


const ordenarPorTitulo = (lista: Tarea[]): Tarea[] =>
    [...lista].sort((a, b) => a.titulo.localeCompare(b.titulo));



// Ejemplo 
const tareas: Tarea[] = [];

const tarea1 = crearTarea("Estudiar para el parcial", "Paradigmas de Programación");
const tarea2 = crearTarea("Hacer el TP 4", "ToDo List funcional", "En Curso", "Medio");

const lista1 = agregarTarea(tareas, tarea1);
const lista2 = agregarTarea(lista1, tarea2);

const lista3 = actualizarTarea(lista2, "Estudiar para el parcial", { estado: "Terminada" });

const pendientes = filtrarPorEstado(lista3, "Pendiente");
const ordenadas = ordenarPorTitulo(lista3);

console.log("Todas:", lista3);
console.log("Pendientes:", pendientes);
console.log("Ordenadas:", ordenadas);