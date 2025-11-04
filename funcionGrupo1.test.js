const { verificarLimite } = require("./funcionGrupo1");

describe("verificarLimite", () => {
  test("acepta pedido menor o igual a S/5000", () => {
    const productos = [
      { precio: 1000, cantidad: 2 }, // 2000
      { precio: 500, cantidad: 3 },  // 1500 => 3500
    ];
    const resultado = verificarLimite(productos, 0);
    expect(resultado).toBe(3500);
  });

  test("rechaza pedido mayor a S/5000", () => {
    const productos = [
      { precio: 2000, cantidad: 2 }, // 4000
      { precio: 1200, cantidad: 1 }, // 1200 => 5200
    ];
    const resultado = verificarLimite(productos, 0);
    expect(resultado).toBe(
      "Error: el total supera el límite permitido de S/5000"
    );
  });
});
