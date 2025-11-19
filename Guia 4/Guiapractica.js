
// 1.Contar el número total de palabras

let texto = "Hola mundo desde Quito"; 
let palabras = 0;
for (let i = 0; i < texto.length; i++) {
  if ( (texto[i] === ' ' || texto[i] === '\n') && i > 0 && texto[i-1] !== ' ' && texto[i-1] !== '\n' ) {
    palabras++;
  }
}
if (texto.length > 0 && texto[texto.length - 1] !== ' ' && texto[texto.length - 1] !== '\n') {
  palabras++;
}

console.log("Número de palabras:", palabras);



// 2. Contar signos de puntuación
let texto = "Hola, ¿cómo estás?."; // Cambiar texto
let signos = 0;
for (let j = 0; j < signos.length; j++) {
    if (texto[i] === signos[j]) {
      signos++;
      break; 
    }
  }

console.log("Signos de puntuación: " + signos);
