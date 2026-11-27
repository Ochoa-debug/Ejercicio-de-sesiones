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

function mostrarBienvenida(nombre: string): void {
  console.log("¡Bienvenido al evento universitario!");
  console.log(`Participante: ${nombre}`);
  console.log("Gracias por asistir.");
  console.log("------------------------------");
}

async function main() {
  const nombre1 = await preguntar("Ingresá el nombre del participante 1: ");
  const nombre2 = await preguntar("Ingresá el nombre del participante 2: ");
  const nombre3 = await preguntar("Ingresá el nombre del participante 3: ");

  mostrarBienvenida(nombre1);
  mostrarBienvenida(nombre2);
  mostrarBienvenida(nombre3);

  rl.close();
}

main();