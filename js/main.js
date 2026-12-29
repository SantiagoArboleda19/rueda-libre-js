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

console.log(
  `Cotización: ${cantidad} bicicleta(s) eléctrica(s) por medio día = $${total.toLocaleString("es-CO")}`,
);

console.table({
  tarifaUrbanaHora,
  tarifaUrbanaMedioDia,
  tarifaUrbanaDiaCompleto,
  tarifaMontanaHora,
  tarifaMontanaMedioDia,
  tarifaMontanaDiaCompleto,
  tarifaElectricaHora,
  tarifaElectricaMedioDia,
  tarifaElectricaDiaCompleto,
});

alert("Bienvenido al sistema de reservas.");
let opcion = "registro";
do {
  switch (opcion) {
    case "registro":

      let bicicleta = undefined;
      do {
        const bicicletaEntrada = prompt(
          `Elige el tipo de bicicleta (por los numeros).\n1. Urbana\n2. Montaña\n3. Eléctrica`,
        );
        switch (bicicletaEntrada) {
          case null:
            bicicleta = null;
            break;
          case "1":
            bicicleta = "Urbana";
            break;
          case "2":
            bicicleta = "Montaña";
            break;
          case "3":
            bicicleta = "Eléctrica";
            break;
          default:
            console.warn(
              "Ingresaste una bicicleta no valida.\nIntenta de nuevo.",
            );
            alert("Ingresaste una bicicleta no valida.\nIntenta de nuevo.");
            break;
        }
      } while (bicicleta === undefined);

      if (bicicleta === null) {
        break;
      }

      let plan = undefined;
      do {
        const planEntrada = prompt(`Elige el plan (por los numeros).\n1. 1 hora\n2. Medio día\n3. Día completo`);
        switch (planEntrada) {
          case null:
            plan = null;
            break;
          case "1":
            plan = "1 hora";
            break;
          case "2":
            plan = "Medio día";
            break;
          case "3":
            plan = "Día completo";
            break;
          default:
            console.warn("Ingresaste un plan no valido.\nIntenta de nuevo.");
            alert("Ingresaste un plan no valido.\nIntenta de nuevo.");
            break;
        }
      } while (plan === undefined);

      if (plan === null) {
        break;
      }

      let cantidad;
      do {
        const cantidadEntrada = prompt("¿Cuántas bicicletas?");
        if (cantidadEntrada === null) {
          cantidad = null;
          break;
        }
        cantidad = Number(cantidadEntrada);

        if (Number.isNaN(cantidad) || cantidad < 1) {
          console.warn("Cantidad no válida");
          alert("Cantidad no válida");
        }
      } while (Number.isNaN(cantidad) || cantidad < 1);

      if (cantidad === null) {
        break;
      }

      let dia = undefined;
      do {
        const diaEntrada = prompt(`Elige el día (por los numeros).\n1. Lunes\n2. Martes\n3. Miércoles\n4. Jueves\n5. Viernes\n6. Sábado\n7. Domingo`);
        switch (diaEntrada) {
          case null:
            dia = null;
            break;
          case "1":
            dia = "lunes";
            break;
          case "2":
            dia = "martes";
            break;
          case "3":
            dia = "miércoles";
            break;
          case "4":
            dia = "jueves";
            break;
          case "5":
            dia = "viernes";
            break;
          case "6":
            dia = "sábado";
            break;
          case "7":
            dia = "domingo";
            break;
          default:
            console.warn("Ingresaste un dia no valido.\nIntenta de nuevo.");
            alert("Ingresaste un dia no valido.\nIntenta de nuevo.");
            break;
        }
      } while (dia === undefined);

      if (dia === null) {
        break;
      }

      let tarifa;
      switch (bicicleta) {
        case "Urbana":
          switch (plan) {
            case "1 hora":
              tarifa = tarifaUrbanaHora;
              break;
            case "Medio día":
              tarifa = tarifaUrbanaMedioDia;
              break;
            case "Día completo":
              tarifa = tarifaUrbanaDiaCompleto;
              break;
          }
          break;
        case "Montaña":
          switch (plan) {
            case "1 hora":
              tarifa = tarifaMontanaHora;
              break;
            case "Medio día":
              tarifa = tarifaMontanaMedioDia;
              break;
            case "Día completo":
              tarifa = tarifaMontanaDiaCompleto;
              break;
          }
          break;
        case "Eléctrica":
          switch (plan) {
            case "1 hora":
              tarifa = tarifaElectricaHora;
              break;
            case "Medio día":
              tarifa = tarifaElectricaMedioDia;
              break;
            case "Día completo":
              tarifa = tarifaElectricaDiaCompleto;
              break;
          }
          break;
      }

      const cumple = confirm("¿Hoy cumples años?\nAceptar = sí, Cancelar = no");
      const regalo = cumple ? "Recorrido guiado gratis" : "Ninguno";

      const subtotal = tarifa * cantidad;

      let descuento = 0;

      if (bicicleta === "Urbana" && dia === "martes") {
        const bicicletasPagadas = Math.ceil(cantidad / 2);
        descuento = subtotal - bicicletasPagadas * tarifa;
      } else if (
        bicicleta === "Eléctrica" &&
        (dia === "lunes" || dia === "martes" || dia === "miércoles" || dia === "jueves")
      ) {
        descuento = subtotal * 0.2;
      }

      const total = subtotal - descuento;

      const resumen = `Cotización Rueda Libre
Bicicleta: ${bicicleta}
Plan: ${plan}
Cantidad: ${cantidad}
Día: ${dia}

Subtotal: $${subtotal.toLocaleString("es-CO")}
Descuento: $${descuento.toLocaleString("es-CO")}
Total: $${total.toLocaleString("es-CO")}
Regalo: ${regalo}`;

      alert(resumen);
      console.log(resumen);

      break;
    default:
      console.warn("Ingresaste una opcion no valida.\nIntenta de nuevo.");
      alert("Ingresaste una opcion no valida.\nIntenta de nuevo.");
      break;
  }
  opcion = prompt(`registro: nueva reserva\nsalir: no mas registros`)
    ?.toLowerCase()
    .trim();
} while (opcion !== "salir");
