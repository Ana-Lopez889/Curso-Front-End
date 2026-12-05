export const actualizarContador = (carrito) => {
  const contador = document.getElementById("contador-carrito");
  if (contador) {
    if (carrito.length > 0) {
      contador.textContent = carrito.length;
      contador.style.display = "flex";
    } else {
      contador.textContent = "";
      contador.style.display = "none";
    }
  }
};

export const mostrarMensaje = (texto) => {
  alert(texto);
};
