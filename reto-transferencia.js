//Declaro el saldo inicial
let miSaldo = 10000;

//Crear la funcion enviarTransferencia

function enviarTransferencia(destinario, monto) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!destinario) {
                reject(new Error("Debes indicar un destinatario."));

            } else if (monto > miSaldo) {
                reject(new Error("Fondos insuficientes para transferir."));
            } else {
                miSaldo -= monto;
                resolve({ destinario, montoEnviado: monto, nuevoSaldo: miSaldo });

            }
        }, 1500);


    });
}
async function ejecutarTransferencia(destinatario, monto) {
    try {
        console.log("Procesando transferencia...");

        const recibo = await enviarTransferencia(destinatario, monto);
        console.log("✅ Transferencia exitosa, destinatario:", recibo.destinario, "su saldo es:",
            recibo.nuevoSaldo);

    } catch (error) {
        console.error("❌ Error en transferencia:", error.message);

    } finally {
        console.log("--- Operación bancaria finalizada ---\n");
    }
}

// ejecutarTransferencia("Maria Perez", 3500);
ejecutarTransferencia("Carlos Ruiz", 15000);