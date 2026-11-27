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

function crearSaludo(nombre: string): string {
  return `Hola ${nombre}, bienvenido a la Universidad de Oriente.`;
}

async function main() {
  const nombre1 = await preguntar("Ingresá el primer nombre: ");
  const nombre2 = await preguntar("Ingresá el segundo nombre: ");

  const saludo1 = crearSaludo(nombre1);
  const saludo2 = crearSaludo(nombre2);

  console.log(saludo1);
  console.log(saludo2);

  rl.close();
}

main();