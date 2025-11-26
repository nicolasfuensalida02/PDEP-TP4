"use strict";
// Tp 4 Programacion funcional
// ToDo List funcional en TypeScript
// ✅ Crear una tarea nueva (función pura salvo la fecha)
const crearTarea = (titulo, descripcion = "", estado = "Pendiente", dificultad = "Fácil", vencimiento) => {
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
// ✅ Agregar tarea a la lista (sin mutar la original)
const agregarTarea = (lista, tarea) => [...lista, tarea];
// ✅ Filtrar tareas por estado
const filtrarPorEstado = (lista, estado) => lista.filter((t) => t.estado === estado);
// ✅ Actualizar tarea sin mutar la original
const actualizarTarea = (lista, titulo, cambios) => lista.map((t) => t.titulo === titulo
    ? Object.freeze(Object.assign(Object.assign(Object.assign({}, t), cambios), { ultimaEdicion: new Date() }))
    : t);
// ✅ Ordenar tareas por título (función pura)
const ordenarPorTitulo = (lista) => [...lista].sort((a, b) => a.titulo.localeCompare(b.titulo));
// ✅ Ejemplo de uso
const tareas = [];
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
