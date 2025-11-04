const { calcularTotalPedido } = require("./pedido");

function verificarLimite(productos, descuento) {
  const total = calcularTotalPedido(productos, descuento);

  if (typeof total === "string") {
    return total;
  }

  if (total > 5000) {
    return "Error: el total supera el límite permitido de S/5000";
  }

  return total;
}

module.exports = { verificarLimite };
