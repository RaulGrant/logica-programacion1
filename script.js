// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
  // Solicitar tres números al usuario
  const num1 = parseFloat(prompt('Ingrese el primer número:'));
  const num2 = parseFloat(prompt('Ingrese el segundo número:'));
  const num3 = parseFloat(prompt('Ingrese el tercer número:'));

  const outputDiv = document.getElementById('output');

  // Función para mostrar en consola y en el DOM
  function mostrarMensaje(mensaje) {
    console.log(mensaje);
    const p = document.createElement('p');
    p.textContent = mensaje;
    p.classList.add('result');
    outputDiv.appendChild(p);
  }

  // Comprobar si los tres números son iguales
  if (num1 === num2 && num2 === num3) {
    const msg = 'Los tres números son iguales: ' + num1 + ', ' + num2 + ', ' + num3;
    mostrarMensaje(msg);
  } else {
    // Ordenar de menor a mayor y de mayor a menor
    const numeros = [num1, num2, num3];
    const asc = [...numeros].sort((a, b) => a - b);
    const desc = [...numeros].sort((a, b) => b - a);

    mostrarMensaje('Orden de mayor a menor: ' + desc.join(', '));
    mostrarMensaje('Orden de menor a mayor: ' + asc.join(', '));
  }

  // Pruebas sugeridas
  console.log('--- Pruebas ---');
  const pruebas = [
    [4, 4, 2],
    [4, 2, 4],
    [2, 4, 4],
    [5, 1, 3],    // Ejemplo adicional
    [7, 7, 7]     // Ejemplo: todos iguales
  ];
  pruebas.forEach(nums => {
    const [a, b, c] = nums;
    const sortedAsc = [...nums].sort((x, y) => x - y);
    const sortedDesc = [...nums].sort((x, y) => y - x);
    if (a === b && b === c) {
      console.log(`Entrada: ${a}, ${b}, ${c} => Todos iguales`);
    } else {
      console.log(`Entrada: ${a}, ${b}, ${c} => Desc: ${sortedDesc.join(', ')}, Asc: ${sortedAsc.join(', ')}`);
    }
  });
});