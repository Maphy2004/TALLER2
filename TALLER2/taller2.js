// Taller de Programación en JavaScript

// PARTE 1: VARIABLES
// Ejercicio 1 - Tipos de variables

let nombre = "María Fernanda";
let edad = 21;
let meGustaProgramar = true;

console.log("Mi nombre es: ", nombre);
console.log("Mi edad es: ", edad);
console.log("Me gusta programar: ", meGustaProgramar);

// Ejercicio 2 - Diferencias entre let, const y var

// 1. Declarar con let y cambiarle el valor
let ciudad = "Cartagena";
console.log("Ciudad inicial:", ciudad);
ciudad = "Cali";
console.log("Ciudad cambiada a:", ciudad);

// 2. Declarar con const e intentar cambiar el valor
const pais = "Suiza";
console.log("País inicial:", pais);
// pais = "Canadá"; // Esto causará un error, descomentar para verlo.

// 3. Declarar con var y cambiarla dentro de un bloque
var color = "vinotinto";
console.log("Color antes del bloque:", color);
if (true) {
  var color = "azul";
  console.log("Color dentro del bloque:", color);
}
console.log("Color después del bloque:", color);
// La variable 'color' se cambió fuera del bloque porque 'var' no tiene ámbito de bloque.


// ------------------------------------------------------------------------------------------
// PARTE 2: CONDICIONALES
// Ejercicio 3 - If / Else

let miEdad = 21;
if (miEdad >= 18) {
  console.log("Eres mayor de edad");
} else {
  console.log("Eres menor de edad");
}

// Ejercicio 4 - Switch

let dia = "lunes"; // Se puede cambiar el valor para probar otros días.

switch (dia) {
  case "lunes":
    console.log("Es lunes, inicio de semana");
    break;
  case "viernes":
    console.log("Es viernes, casi fin de semana");
    break;
  case "sábado":
  case "domingo":
    console.log("Es sábado o domingo, fin de semana");
    break;
  default:
    console.log("Es un día entre semana");
    break;
}


// ------------------------------------------------------------------------------------------
// PARTE 3: CICLOS
// Ejercicio 5 - Ciclo For

console.log("Números del 1 al 10:");
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// Ejercicio 6 - Ciclo While

let numero = 5; // Simulación de un número ingresado
let contador = 0;
while (contador < numero) {
  console.log("Hola");
  contador++;
}