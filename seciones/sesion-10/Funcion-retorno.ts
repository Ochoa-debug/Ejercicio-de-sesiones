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

function mostrarInstrucciones(): void {
  console.log("Aviso: Antes de iniciar el registro de datos");
  console.log("1. Ingresá tu nombre completo");
  console.log("2. Ingresá tu carrera");
  console.log("3. Revisá que los datos sean correctos antes de continuar");
  console.log("------------------------------");
}

async function main() {
  mostrarInstrucciones();

  const nombre = await preguntar("Ingresá tu nombre: ");
  const carrera = await preguntar("Ingresá tu carrera: ");

  console.log(`Registro completado: ${nombre} - ${carrera}`);

  rl.close();
}

main();