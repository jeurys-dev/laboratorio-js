//Base de datos simulada
const zonasEnvio = [{
        zona: "Santo Domingo",
        costo: 200
    },
    { zona: "Santiago", costo: 350 },
    { zona: "Punta Cana", costo: 500 },
];

function calcularTarifa(nombreZona, montoCompra) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const zonaEncontrada = zonasEnvio.find((item) => item.zona === nombreZona);

            if (!zonaEncontrada) {
                reject(new Error("No hacemos envios a esa zona."));
            } else if (montoCompra <= 0) {
                reject(new Error("El monto de compra debe ser mayor a cero."));
            } else {
                let costoEnvio = zonaEncontrada.costo;
                if (montoCompra >= 5000) {
                    costoEnvio = 0;
                }
                resolve({
                    zona: nombreZona,
                    montoCompra: costoEnvio,
                    totalPagar: montoCompra + costoEnvio
                });
            }
        }, 1200);
    })
}

//El orquestador

async function cotizarPedido(zona, monto) {
    try {
        console.log("Calculando costo de envio....");
        const cotizacion = await calcularTarifa(zona, monto);
        console.table(cotizacion);
    } catch (error) {
        console.error(error.message);
    } finally {
        console.log("-- - Cotizacion finalizada - --\n ");

    }
}


//Pruebas
// Zona Invalida.
// cotizarPedido("La Romana", 2000);
//Envio con costo normal
// cotizarPedido("Santiago", 2000);
//Envio gratis por compra grande
cotizarPedido("Punta Cana", 6000);