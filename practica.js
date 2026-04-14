/*Ejercicio 01 – Funciones y Arrays
1)Crear una función que reciba dos parámetros y retorne un valor.

2) Crear una función que se llame calcularAreaCuadrado que reciba un parámetro que sea el

lado del cuadrado, calcule el área y la retorne.
3) Crear una función por declaración, puede hacer lo que quieras.

4) Crear una función lambda por expresión que se llame autosuma, recibe un parámetro que
es un array de números y retorna la suma del total de los números (utilizar foreach para
recorrer el array)

5) Crear una función flecha (arrow function) que reciba un nombre, el año de nacimiento, y
retorne un string que diga: “Hola -nombre- este año tenes o cumplis -numero- años”

6) crear una función lambda que se llame inscribirAlumno, que reciba un array de alumnos y
un nombre, que agregue al alumno en la ultima posición del array.

7) Crear una función que se llame buscador, que reciba un array con nombres de alumnos y un
nobre a buscar, y diga si encuentra el nombre en la lista.

Ejercicio 02 – Callbacks

1) Definir una función que se llame Calculadora, que reciba un array de números, y
una callback.

A) Pasarle por argumento una función arrow que realice la suma de los elemtos
del array.

B) Pasarle por argumento una función arrow que realice la resta de los elementos
del array.

C) Pasarle por argumento una función arrow que realice la multiplicación de los
elementos.

2) Definir una función llamada agregarSiEstaEntreCeroYDiez, que reciba un número,
y un array, la función debe validar si el número es mayor o igual a cero y menor o
igual a 10, en caso favorable, debe agregarlo en la primera posición del array, caso
contrario debe arrojar un error informando que el número es mayor o menor a lo
establecido. Debe retornar el array con el resultado.

3) Definir una función similar a la del punto 2, pero que en vez de un número reciba
un array con números y valide si cada uno de los elementos cumple con la
condición de estar entre cero y diez, debe retornar un array con los números que
cumplan la función.

4) Momento de creatividad! – Definir una función que reciba tres parámetros, algo, y
dos callbacks, que internamente las ejecute y realice algún procedimiento.

5) Realizar una función que se llame validarIngreso, que reciba una edad, y una
callback. Esta función debe validar por medio de un operador ternario si puede
intregar o no (la condición es que sea mayor a 18 años). El resultado del operador
ternario de debe pasar como argumento a la ejecución de la callback. (Podes
elegir que hacer con la función callback que le vas a pasar por agumento a la
función validarIngreso)
*/


//  EJERCICIO 01 – FUNCIONES

// 1) Función que recibe dos parámetros y retorna un valor
function sumarDos(a, b) {
  return a + b;
}
console.log("1)", sumarDos(3, 7)); // 10

// ─────────────────────────────────────────────────────────────
// 2) calcularAreaCuadrado
function calcularAreaCuadrado(lado) {
  return lado * lado;
}
console.log("2)", calcularAreaCuadrado(5)); // 25

// ─────────────────────────────────────────────────────────────
// 3) Función por declaración (puede hacer lo que quieras)
function saludar(nombre) {
  return `¡Hola, ${nombre}! Bienvenido.`;
}
console.log("3)", saludar("Gustavo"));

// ─────────────────────────────────────────────────────────────
// 4) Función lambda por EXPRESIÓN llamada "autosuma"
//    Recibe un array de números y retorna la suma usando forEach
const autosuma = function (numeros) {
  let total = 0;
  numeros.forEach(function (n) {
    total += n;
  });
  return total;
};
console.log("4)", autosuma([1, 2, 3, 4, 5])); // 15

// ─────────────────────────────────────────────────────────────
// 5) Arrow function que recibe nombre y año de nacimiento
const calcularEdad = (nombre, anioNacimiento) => {
  const anioActual = new Date().getFullYear();
  const edad = anioActual - anioNacimiento;
  return `Hola ${nombre} este año tenes o cumplis ${edad} años`;
};
console.log("5)", calcularEdad("Juan", 2000));


// 6) Función lambda "inscribirAlumno"
//    Recibe un array de alumnos y un nombre, agrega al final
const inscribirAlumno = function (alumnos, nombre) {
  alumnos.push(nombre);
  return alumnos;
};
let listaAlumnos = ["Ana", "Pedro", "Lucía"];
console.log("6)", inscribirAlumno(listaAlumnos, "Carlos"));


// 7) Función "buscador"
//    Recibe un array de nombres y un nombre a buscar
function buscador(alumnos, nombre) {
  const encontrado = alumnos.includes(nombre);
  if (encontrado) {
    return ` "${nombre}" fue encontrado en la lista.`;
  } else {
    return ` "${nombre}" no está en la lista.`;
  }
}
console.log("7)", buscador(["Ana", "Pedro", "Lucía"], "Pedro"));
console.log("7)", buscador(["Ana", "Pedro", "Lucía"], "Martín"));


//  EJERCICIO 02 – CALLBACKS 

// 1) Calculadora que recibe un array y una callback
function Calculadora(numeros, callback) {
  return callback(numeros);
}

// A) Suma de los elementos
const sumaArray = (numeros) =>
  numeros.reduce((acumulador, n) => acumulador + n, 0);

// B) Resta de los elementos (resta el primero con todos los siguientes)
const restaArray = (numeros) =>
  numeros.reduce((acumulador, n) => acumulador - n);

// C) Multiplicación de los elementos
const multiplicaArray = (numeros) =>
  numeros.reduce((acumulador, n) => acumulador * n, 1);

console.log("1A) Suma:", Calculadora([10, 5, 3], sumaArray));       
console.log("1B) Resta:", Calculadora([10, 5, 3], restaArray));     
console.log("1C) Mult:", Calculadora([10, 5, 3], multiplicaArray)); 


// 2) agregarSiEstaEntreCeroYDiez
//    Valida un número: si está entre 0 y 10 lo agrega al inicio;
//    si no, lanza un error.
function agregarSiEstaEntreCeroYDiez(numero, array) {
  if (numero >= 0 && numero <= 10) {
    array.unshift(numero); 
    return array;
  } else {
    throw new Error(
      `Error: el número ${numero} es mayor o menor a lo establecido (0-10).`
    );
  }
}

try {
  console.log("2)", agregarSiEstaEntreCeroYDiez(7, [3, 5]));  
  console.log("2)", agregarSiEstaEntreCeroYDiez(15, [3, 5])); 
} catch (e) {
  console.error(e.message);
}

// 3) Versión que recibe un ARRAY de números y filtra los válidos
function filtrarEntreCeroYDiez(numeros) {
  const validos = [];
  numeros.forEach(function (n) {
    if (n >= 0 && n <= 10) {
      validos.push(n);
    }
  });
  return validos;
}

console.log("3)", filtrarEntreCeroYDiez([3, 15, 7, -2, 10, 0, 11]));


// 4) Función creativa con tres parámetros y DOS callbacks
//    Recibe un texto, lo transforma con callback1 y luego con callback2
function transformarTexto(texto, callback1, callback2) {
  const resultado1 = callback1(texto);
  const resultado2 = callback2(resultado1);
  return resultado2;
}

const aMayusculas = (str) => str.toUpperCase();
const agregarSignos = (str) => `¡${str}!`;

console.log(
  "4)",
  transformarTexto("hola mundo", aMayusculas, agregarSignos)
); 

// ─────────────────────────────────────────────────────────────
// 5) validarIngreso
//    Recibe una edad y una callback.
//    Usa operador ternario para validar si es mayor de 18,
//    y pasa el resultado como argumento a la callback.
function validarIngreso(edad, callback) {
  const mensaje =
    edad >= 18
      ? "Puede ingresar."
      : "No puede ingresar, es menor de edad.";
  callback(mensaje);
}

const mostrarMensaje = (resultado) => console.log("5)", resultado);

validarIngreso(20, mostrarMensaje); 
validarIngreso(15, mostrarMensaje); 