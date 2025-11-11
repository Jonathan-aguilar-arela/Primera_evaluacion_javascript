// console.log("-----ejercicio 1 -----"); 
// let num1 = parseInt(prompt("Ingresa el primer número (1-50):"), 10);
// let num2 = parseInt(prompt("Ingresa el segundo número (1-50):"), 10);
// // Validación estricta: ambos deben estar entre 1 y 50
// if (
//   isNaN(num1) || isNaN(num2) || 
//   num1 < 1 || num1 > 50 || 
//   num2 < 1 || num2 > 50
// ) {
//   console.log("Entrada inválida en ejercicio 1.");
// } else {
//   for (let a = 1; a <= 50; a++) {
//     if (a === num1 || a === num2) {
//       console.log("¡Lotería!");
//     } else {
//       console.log(a);
//     }
//   }
// }
// console.log("----- Fin ejercicio 1 -----");




// console.log("-----ejercicio 2 -----"); 

// for (var b = 1; b <= 100; b++) {
//   if (b % 3 === 0 && b % 5 === 0) {
//     console.log("FizzBuzz");
//   } else if (b % 3 === 0) {
//     console.log("Fizz");
//   } else if (b % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(b);
//   }
// }
// console.log("----- Fin ejercicio 2 -----"); 




// console.log("-----ejercicio 3 -----"); 
// let arreglo = [5, 1, 8, 6, 3];
// let arregloNuevo = [];
// for (let c = arreglo.length - 1; c >= 0; c--) {
// arregloNuevo.push(arreglo[c]);
// }
// console.log("arreglo:", arreglo);
// console.log("arreglo nuevo:", arregloNuevo);
// console.log("----- Fin ejercicio 3 -----");




// console.log("-----ejercicio 4 -----"); 
// let arreglo4 = [4, 5, 1, 8, 3];
// let mayor = arreglo4[0];
// for (let d = 1; d < arreglo4.length; d++) {
//   if (arreglo4[d] > mayor) {
//     mayor = arreglo4[d];
//   }
// }
// console.log("arreglo:", arreglo4);
// console.log("numero mayor:", mayor);
// console.log("----- Fin ejercicio 4 -----");




// console.log("-----ejercicio 5 -----"); 
// let arreglo5 = [3, 4, 5, 12, 6, 1, 13];
// let arregloPar = [];
// for (let e = 0; e < arreglo5.length; e++) {
//   if (arreglo5[e] % 2 === 0) {
//     arregloPar.push(arreglo5[e]);
//   }
// }
// console.log("arreglo:", arreglo5);
// console.log("arreglopar:", arregloPar);
// console.log("----- Fin ejercicio 5 -----");




// console.log("-----ejercicio 6 -----"); 
// const library = [
// {
// author: 'Bill Gates',
// title: 'The Road Ahead',
// readingStatus: true,
// },
// {
// author: 'Steve Jobs',
// title: 'Walter Isaacson',
// readingStatus: true,
// },
// {
// author: 'Suzanne Collins',
// title: 'Mockingjay: The Final Book of The Hunger Games',
// readingStatus: false,
// }
// ];
// for (let f = 0; f < library.length; f++) {
//   if (library[f].readingStatus === true) {
//     console.log("titulo:", library[f].title, "- Autor:", library[f].author);
//   }
// }
// console.log("----- Fin ejercicio 6 -----");





// console.log("-----ejercicio 7 -----"); 
// let diametro = parseFloat(prompt("Ejercicio 7 - Ingresa el diámetro de la rueda (m):"));
// let grosor = parseFloat(prompt("Ejercicio 7 - Ingresa el grosor de la rueda (m):"));
// if (isNaN(diametro) || isNaN(grosor)) {
//   console.log("Entrada inválida en ejercicio 7.");
// } else {
//   if (diametro > 1.4) {
//     console.log("La rueda es para un vehículo grande.");
//     if (grosor < 0.4) {
//       console.log("Su grosor es inferior al recomendado.");
//     }
//   } else if (diametro <= 1.4 && diametro > 0.8) {
//     console.log("La rueda es para un vehículo mediano.");
//     if (grosor < 0.25) {
//       console.log("Su grosor es inferior al recomendado.");
//     }
//   } else {
//     console.log("La rueda es para un vehículo pequeño.");
//   }
// }
// console.log("----- Fin ejercicio 7 -----");




// console.log("-----ejercicio 8 -----"); 
// let precioBase = 50;
// let topping = prompt("Ejercicio 8 - Elige topping: oreo, kitkat o brownie");
// if (topping === null) topping = "";
// topping = topping.toLowerCase().trim();
// let precioFinal = precioBase;
// if (topping === "") {
//   console.log("Helado sin topping. Precio:", precioFinal, "MXN");
// } else if (topping === "oreo") {
//   precioFinal = precioBase + 10;
//   console.log("Helado con topping Oreo. Precio:", precioFinal, "MXN");
// } else if (topping === "kitkat") {
//   precioFinal = precioBase + 15;
//   console.log("Helado con topping KitKat. Precio:", precioFinal, "MXN");
// } else if (topping === "brownie") {
//   precioFinal = precioBase + 20;
//   console.log("Helado con topping Brownie. Precio:", precioFinal, "MXN");
// } else {
//   console.log("No tenemos este topping, lo sentimos. Precio del helado sin topping:", precioBase, "MXN");
// }
// console.log("----- Fin ejercicio 8 -----");




// console.log("-----ejercicio 9 -----"); 
// let nivel = prompt("Ejercicio 9 - Elige nivel: course, carrera, master:");
// if (nivel !== null) nivel = nivel.toLowerCase().trim();
// let tieneBeca = prompt("Ejercicio 9 - Tienes beca? Escribe: facebook, google o jesua");
// if (tieneBeca !== null) tieneBeca = tieneBeca.toLowerCase().trim();
// let precioMensual = 0;
// let duracion = 0;
// if (nivel === "course") { precioMensual = 4999; duracion = 2; }
// else if (nivel === "carrera") { precioMensual = 3999; duracion = 6; }
// else if (nivel === "master") { precioMensual = 2999; duracion = 12; }
// else { console.log("Nivel inválido en ejercicio 9."); }
// let descuento = 0;
// if (tieneBeca === "facebook") descuento = 0.20;
// else if (tieneBeca === "google") descuento = 0.15;
// else if (tieneBeca === "jesua") descuento = 0.50;
// let precioConDescuento = precioMensual - (precioMensual * descuento);
// let costoTotal = precioConDescuento * duracion;
// console.log("Nivel:", nivel, "Precio mensual:", precioMensual);
// console.log("Descuento aplicado:", (descuento*100) + "%");
// console.log("Precio mensual con descuento:", precioConDescuento);
// console.log("Costo total por", duracion, "meses:", costoTotal);
// console.log("----- Fin ejercicio 9 -----");






// console.log("-----ejercicio 10-----"); 
// let tipo = prompt("Tipo de vehículo: coche, moto o autobus");
// if (tipo !== null) tipo = tipo.toLowerCase().trim();
// let kms = parseFloat(prompt("Kms recorridos:"));
// let litros = parseFloat(prompt("Litros consumidos:"));
// let precioKm = 0;
// if (tipo === "coche") precioKm = 0.20;
// else if (tipo === "moto") precioKm = 0.10;
// else if (tipo === "autobus" || tipo === "autobús") precioKm = 0.5;
// else console.log("Tipo de vehículo inválido en ejercicio 10.");
// let extra = 0;
// if (!isNaN(litros)) {
// if (litros > 0 && litros <= 100) extra = 5;
// else if (litros > 100) extra = 10;
// }
// let total = (precioKm * kms) + extra;
// console.log("Total a pagar:", total);
// console.log("----- Fin ejercicio 10 -----");


