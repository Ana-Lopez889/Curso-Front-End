import {
  guardarCarrito,
  obtenerCarrito,
  vaciarCarritostorage,
} from "./storage.js";

import { actualizarContador, mostrarMensaje } from "./ui.js";

export const agregarAlCarrito = (producto) => {
  const carrito = obtenerCarrito();
  carrito.push(producto);
  guardarCarrito(carrito);
  actualizarContador(carrito);
  mostrarMensaje("Producto agregado correctamente");
};
export const eliminarProducto = (indice) => {
  const carrito = obtenerCarrito();
  carrito.splice(indice, 1);
  guardarCarrito(carrito);
  actualizarContador(carrito);
  mostrarMensaje("Producto eliminado correctamente");
};
export const vaciarCarrito = () => {
  vaciarCarritostorage();
  actualizarContador([]);
  mostrarMensaje("Carrito Vacio");
};
