// @ts-ignore
import * as readline from "readline";
declare const process: any;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function preguntar(pregunta: string): Promise<string> {
  return new Promise((resolve) => rl.question(pregunta, resolve));
}

const esNumeroPar = (numero: number): boolean => numero % 2 === 0;

async function main() {
  console.log("Escribí 'salir' para terminar");

  while (true) {
    const texto = await preguntar("Ingresá un número de lista: ");

    if (texto.toLowerCase() === "salir") {
      break;
    }

    const numero = Number(texto);

    if (isNaN(numero)) {
      console.log("Eso no es un número, intentá de nuevo");
      continue;
    }

    if (esNumeroPar(numero)) {
      console.log(`El número ${numero} es PAR -> va al equipo de pares`);
    } else {
      console.log(`El número ${numero} es IMPAR -> va al equipo de impares`);
    }
  }

  rl.close();
}

main();