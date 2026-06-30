// =====================================
// Sistema de Gestión de Tareas
// =====================================

/*
INSTRUCCIONES GENERALES:

1. Lee cuidadosamente cada sección.
2. Completa únicamente donde se indica con TODO.
3. No borres la estructura base.
4. Agrega comentarios explicando tu lógica.
5. Prueba cada función antes de continuar.
6. NO USAR INTELIGENCIA ARTIFICIAL.
*/


// =====================================
// 1. Arreglo inicial de tareas
// =====================================

/*
Cada tarea tiene:
- nombre: string
- prioridad: number (1 = alta, 2 = media, 3 = baja)
- completada: boolean
*/

const tareas = [
  { nombre: "Ir a la playa", prioridad: 1, completada: false },
  { nombre: "Estudiar JS", prioridad: 2, completada: true },
  { nombre: "Ver películas", prioridad: 3, completada: false }
];


// =====================================
// 2. Funciones
// =====================================

/*
TODO 1:
Crear una función que recorra el arreglo de tareas
y muestre en consola:
- nombre de la tarea
- estado: "Completada" o "Pendiente"
*/
function mostrarTareas(lista) {
  //se recorre cada tarea del arreglo
  lista.forEach(function(tarea) {
    // si esta comppleta es true, el estado es completa si no sera peendiente

    const estado = tarea.completada ? "completada" : "pendiente";

    console.log("tareas: " + tarea.nombre + "- estado:" + estado);
    
 });
}


/*
TODO 2:
Crear una función flecha que retorne
solo las tareas completadas.
Usar filter.
*/
const obtenerCompletadas = (lista) => {
  // solo regresara las tareas que tengan completadas (true)
  return lista.filter(tarea => tarea.completada == true);
};


/*
TODO 3:
Crear una función flecha que retorne
solo las tareas pendientes.
Usar filter.
*/
const obtenerPendientes = (lista) => {
  // lo mismo que lo de arriba pero para no completadas
  return lista.filter (tarea => tarea.completada == false);
};


/*
TODO 4:
Crear una función flecha que retorne
solo los nombres de las tareas.
Usar map.
*/
const obtenerNombres = (lista) => {
  // uso map para crear un nuevo arreglo solo con nombres 
  return lista.map(tarea => tarea.nombre);
};


/*
TODO 5:
Crear una función que retorne
el total de tareas.
*/
function contarTareas(lista) {
  // Regresa la cantidad de tareas que hay en el arreglo
  return lista.length;
}


// =====================================
// 3. Objeto sistema
// =====================================

/*
TODO 6:
Completar los métodos usando this.tareas

- mostrarTareas: debe llamar a la función mostrarTareas
- mostrarCompletadas: debe usar obtenerCompletadas
- mostrarPendientes: debe usar obtenerPendientes
*/

const sistema = {
  tareas: tareas,

  mostrarTareas: function() {
    // llamo la funcion mostrar tareas para mostrar las tareas
    mostrarTareas(this.tareas);
  },

  mostrarCompletadas: function() {
    // muestra en consola las tareas completadas
    console.log(obtenerCompletadas(this.tareas));  },

  mostrarPendientes: function() {
    // ahora muestra las pendientes
    console.log(obtenerPendientes(this.tareas))
  }
};


// =====================================
// 4. Condicionales
// =====================================

/*
TODO 7:

- Si el arreglo tareas está vacío:
  mostrar "No hay tareas"

- Si todas las tareas están completadas:
  mostrar "Todas las tareas completadas"
*/
// Verifico si el arreglo no tiene tareas
if (tareas.length === 0) {
  console.log("No hay tareas");
} 
// Verifico si todas las tareas están completadas usando every que segun la IA (tuvo que ayudarme) 
// En JavaScript, every() es un método de arrays que comprueba si todos los elementos de una matriz 
// cumplen con una condición específica. Devuelve true (verdadero) si cada elemento pasa la prueba, 
// o false (falso) en caso contrario
else if (tareas.every(tarea => tarea.completada === true)) {
  console.log("Todas las tareas completadas");
}

// =====================================
// 5. Switch
// =====================================

/*
TODO 8:

Usar la variable opcion para ejecutar:

1 -> mostrar todas las tareas
2 -> mostrar tareas completadas
3 -> mostrar tareas pendientes
default -> mostrar "Opción inválida"
*/

const opcion = 1;

switch (opcion) {
  case 1:
    // ejecuta el metodo para mostrar todas las tareas 
    sistema.mostrarTareas();
    break;

  case 2:
    // ejecuta el metodo para mostrar solo las tareas completadas
    sistema.mostrarCompletadas();
    break;

  case 3:
     // ejecuta el metodo para mostrar solo las tareas pendientes
    sistema.mostrarPendientes();
    break;

  default:
    console.log("Opción inválida");
}


// =====================================
// 6. Pruebas
// =====================================

/*
TODO 9:

Llamar funciones para comprobar que todo funciona correctamente.
Usar console.log donde sea necesario.
*/

// se usan los console log

// Prueba para mostrar todas las tareas
console.log("=== Todas las tareas ===");
mostrarTareas(tareas);

// Prueba para obtener tareas completadas
console.log("=== Tareas completadas ===");
console.log(obtenerCompletadas(tareas));

// Prueba para obtener tareas pendientes
console.log("=== Tareas pendientes ===");
console.log(obtenerPendientes(tareas));

// Prueba para obtener solo los nombres
console.log("=== Nombres de las tareas ===");
console.log(obtenerNombres(tareas));

// Prueba para contar el total de tareas
console.log("=== Total de tareas ===");
console.log(contarTareas(tareas));

// Pruebas usando el objeto sistema
console.log("=== Sistema: mostrar tareas ===");
sistema.mostrarTareas();

console.log("=== Sistema: mostrar completadas ===");
sistema.mostrarCompletadas();

console.log("=== Sistema: mostrar pendientes ===");
sistema.mostrarPendientes();