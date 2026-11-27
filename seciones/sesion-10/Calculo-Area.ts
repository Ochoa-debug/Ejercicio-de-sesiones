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

function calcularArea(largo: number, ancho: number): number {
  return largo * ancho;
}

async function main() {
  const largoCocina = Number(await preguntar("Largo de la cocina: "));
  const anchoCocina = Number(await preguntar("Ancho de la cocina: "));
  console.log(`El area de la cocina es: ${calcularArea(largoCocina, anchoCocina)} m2`);

  const largoSala = Number(await preguntar("Largo de la sala: "));
  const anchoSala = Number(await preguntar("Ancho de la sala: "));
  console.log(`El area de la sala es: ${calcularArea(largoSala, anchoSala)} m2`);

  rl.close();
}

main();