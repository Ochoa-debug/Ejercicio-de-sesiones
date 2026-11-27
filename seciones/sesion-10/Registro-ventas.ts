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

function mostrarEncabezado(): void {
  console.log("Sistema de Registro de Ventas");
  console.log("------------------------------");
}

function convertirPrecio(texto: string): number {
  return Number(texto);
}

function clasificarCliente(tipo: string): string {
  if (tipo.toLowerCase() === "estudiante") {
    return "Estudiante";
  }
  if (tipo.toLowerCase() === "mayorista") {
    return "Mayorista";
  }
  return "Regular";
}

function calcularTotal(precio: number, cantidad: number, cliente: string): number {
  let total = precio * cantidad;
  if (cliente === "Estudiante") {
    total = total * 0.9;
  }
  if (cliente === "Mayorista") {
    total = total * 0.8;
  }
  return Number(total.toFixed(2));
}

function mostrarResumen(producto: string, precio: number, cantidad: number, cliente: string, total: number): void {
  console.log("------------------------------");
  console.log(`Producto: ${producto}`);
  console.log(`Precio: ${precio}`);
  console.log(`Cantidad: ${cantidad}`);
  console.log(`Tipo de cliente: ${cliente}`);
  console.log(`Total de la venta: ${total}`);
}

async function main() {
  mostrarEncabezado();

  const producto = await preguntar("Ingresá el producto: ");
  const textoPrecio = await preguntar("Ingresá el precio: ");
  const textoCantidad = await preguntar("Ingresá la cantidad: ");
  const tipoIngresado = await preguntar("Ingresá el tipo de cliente (Regular / Estudiante / Mayorista): ");

  const precio = convertirPrecio(textoPrecio);
  const cantidad = Number(textoCantidad);
  const cliente = clasificarCliente(tipoIngresado);
  const total = calcularTotal(precio, cantidad, cliente);

  mostrarResumen(producto, precio, cantidad, cliente, total);

  rl.close();
}

main();