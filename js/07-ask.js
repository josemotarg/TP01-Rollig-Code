// 7.- Escribe un programa que pida 3 números y escriba en la pantalla el mayor de los tres.

let num1 = Number(prompt("Ingresá el primer número:"));
let num2 = Number(prompt("Ingresá el segundo número:"));
let num3 = Number(prompt("Ingresá el tercer número:"));

if (num1 >= num2 && num1 >= num3) {
    alert("El numero mayor es: " + num1);
} else if (num2 >= num1 && num2 >= num3) {
    alert("El numero mayor es: " + num2);
} else {
    alert("El numero mayor es: " + num3);
}

document.write("Hello World");