const cuentaBancaria = {
    titular: "Jeurys Duran",
    saldo: 5000, //Rd 5000 
};

function procesarCobro(monto) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (monto <= 0) {
                reject(new Error("El monto a cobrar debe ser mayor a cero."));

            } else if (monto > cuentaBancaria.saldo) {
                reject(new Error(`Fondos insuficientes. Tu saldo actual es RD$${cuentaBancaria.saldo}.`));
            } else {
                cuentaBancaria.saldo -= monto;
                resolve({
                    transaccionId: "TX-" + Math.floor(Math.random() * 100000),
                    montoCobrado: monto,
                    saldoRestante: cuentaBancaria.saldo,
                });
            }
        }, 1200);
    })
}
async function realizarCompra(producto, precio) {
    try {
        console.log("Procesando compra de", producto, "por RD$", precio, "...");
        const recibo = await procesarCobro(precio);
        console.log("Pago Aprobado");
        console.table(recibo);

    } catch (error) {
        console.error("Pago rechazado", error.message);


    } finally {
        console.log("---TRANSACCION FINALIZADA---\n");

    }
}

//Prueba 1 compra valida
// realizarCompra("Teclado Mecanico", 1500);

//Prueba 2 Descomenta para probar fondos insuficientes
realizarCompra("Monitor 4K", 12000);