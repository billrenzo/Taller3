const { calcularTotalPedido } = require("./pedido");
const { verificarLimite } = require("./funcionGrupo1");

describe("Integración calcularTotalPedido + verificarLimite", () => {
  test("calcula total y luego valida que no pase el límite", () => {
    const productos = [{ precio: 1500, cantidad: 3 }]; // 4500
    const totalBase = calcularTotalPedido(productos, 0);
    const resultado = verificarLimite(productos, 0);

    expect(totalBase).toBe(4500);
    expect(resultado).toBe(4500);
  });

  test("rechaza pedido cuando el total supera S/5000", () => {
    const productos = [{ precio: 3000, cantidad: 2 }]; // 6000
    const totalBase = calcularTotalPedido(productos, 0);
    const resultado = verificarLimite(productos, 0);

    expect(totalBase).toBe(6000);
    expect(resultado).toBe(
      "Error: el total supera el límite permitido de S/5000"
    );
  });
});
