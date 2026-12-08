// 6- Escribe un programa que pida dos números y escriba en la pantalla cual es el mayor.

let num1 = Number(prompt("Ingresá el primer número:"));
let num2 = Number(prompt("Ingresá el segundo número:"));

if (num1 > num2) {
    alert("El numero mayor es: " + num1);
} else if (num2 > num1) {
    alert("El numero mayor es: " + num2);
} else {
    alert("Ambos números son iguales.");
}
