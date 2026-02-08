console.log("Inicio");
console.time();

let discoActual: number | undefined = undefined;
let movimientos = 0;
const posteA: Array<number> = [5, 4, 3, 2, 1];
const posteB: Array<number> = [];
const posteC: Array<number> = [];

console.log("A: " + posteA);
console.log("B: " + posteB);
console.log("C: " + posteC);

//Todas las piezas deben ir al medio primero

function torresDeHanoi(
  n: number,
  origen: number[],
  destino: number[],
  auxiliar: number[],
) {
  if (n === 1) transferir(origen, destino);
  else {
    //Mover todos los discos al poste del medio
    torresDeHanoi(n - 1, origen, auxiliar, destino);
    //Movemos el más grande al destino
    transferir(origen, destino);
    //Movemos los discos del poste auxiliar al destino utilizando el poste de origen como auxiliar
    torresDeHanoi(n - 1, auxiliar, destino, origen);
  }
}

torresDeHanoi(posteA.length, posteA, posteC, posteB);
console.timeEnd();
console.log(`Resuelto en: ${movimientos} movimientos`);

function transferir(poste: Array<number>, otro_poste: Array<number>) {
  const pieza = poste.pop();
  if (!pieza) return;
  otro_poste.push(pieza);
  movimientos += 1;

  console.log("------------------<o>------------------");
  console.log("A: " + posteA);
  console.log("B: " + posteB);
  console.log("C: " + posteC);
}
