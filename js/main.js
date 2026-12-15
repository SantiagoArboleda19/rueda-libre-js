console.log("Rueda Libre JS v0.1 cargado");

const tarifaUrbanaHora = 10000;
const tarifaUrbanaMedioDia = 30000;
const tarifaUrbanaDiaCompleto = 50000;

const tarifaMontanaHora = 15000;
const tarifaMontanaMedioDia = 45000;
const tarifaMontanaDiaCompleto = 70000;

const tarifaElectricaHora = 25000;
const tarifaElectricaMedioDia = 70000;
const tarifaElectricaDiaCompleto = 110000;

const cantidad = 2;
const total = cantidad * tarifaElectricaMedioDia;

console.log(`Cotización: ${cantidad} bicicleta(s) eléctrica(s) por medio día = $${total.toLocaleString("es-CO")}`);

console.table({
  tarifaUrbanaHora,
  tarifaUrbanaMedioDia,
  tarifaUrbanaDiaCompleto,
  tarifaMontanaHora,
  tarifaMontanaMedioDia,
  tarifaMontanaDiaCompleto,
  tarifaElectricaHora,
  tarifaElectricaMedioDia,
  tarifaElectricaDiaCompleto
}); 