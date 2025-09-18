// Solicitar los números
    let num1 = parseInt(prompt("Ingresa el primer número:"));
    let num2 = parseInt(prompt("Ingresa el segundo número:"));
    let num3 = parseInt(prompt("Ingresa el tercer número:"));

    // Guardar en un array para facilitar ordenamiento
    let numeros = [num1, num2, num3];

    // Un if si todos los números son iguales
    if (num1 === num2 && num2 === num3) {
      console.log("Todos los números son iguales:", numeros);
      document.getElementById("resultado").innerHTML = "Todos los números son iguales: " + numeros.join(", ");
    } else {
      // Ordenar de mayor a menor
      let descendente = [...numeros].sort((a, b) => b - a);
      // Ordenar de menor a mayor
      let ascendente = [...numeros].sort((a, b) => a - b);

      console.log("Orden descendente:", descendente);
      console.log("Orden ascendente:", ascendente);

      document.getElementById("resultado").innerHTML =
        "<strong>Orden descendente:</strong> " + descendente.join(", ") + "<br>" +
        "<strong>Orden ascendente:</strong> " + ascendente.join(", ");
    }