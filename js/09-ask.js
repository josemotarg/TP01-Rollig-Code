// 9.- Escribe un programa que pida una frase y escriba las vocales que aparecen
// Nota: Tener en cuenta la función length y substring o charAt (developer mozilla)

// 1. Pedir la frase al usuario
let frase = prompt("Escribe una frase:");

// 2. Definir las vocales (incluyendo mayúsculas y con tilde)
let vocales = "aeiouáéíóúAEIOUÁÉÍÓÚ";
let vocalesEncontradas = "";

// 3. Recorrer la frase letra por letra
for (let i = 0; i < frase.length; i++) {
  let letra = frase[i];
  
  // Verificar si la letra actual está dentro de nuestra cadena de vocales
  if (vocales.includes(letra)) {
    vocalesEncontradas += letra + " ";
  }
}

// 4. Mostrar el resultado
alert("Las vocales que aparecen son: " + vocalesEncontradas);
console.log("Las vocales que aparecen son: " + vocalesEncontradas);