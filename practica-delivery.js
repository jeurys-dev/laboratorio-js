const deliverys = [
    { id: 1, nombre: "Juan", tarifaZona: 1500, libre: true },
    { id: 2, nombre: "Pedro", tarifaZona: 1000, libre: false },
    { id: 3, nombre: "Julio", tarifaZona: 2000, libre: true },
];

const cliente = {
    nombre: "Jeurys",
    balance: 4000,
};

function buscarMotorista(motoristaId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Buscando motorista cerca...");
            const motoristaEncontrado = deliverys.find(
                (motorista) => motorista.id === motoristaId
            );

            if (!motoristaEncontrado) {
                reject(new Error("No existe un motorista con ese ID."));
            } else if (!motoristaEncontrado.libre) {
                reject(new Error("Ese motorista está ocupado en otro envío."));
            } else {
                resolve(motoristaEncontrado);
            }
        }, 800);
    });
}

function calcularEnvio(tarifaZona, balanceCliente, montoPedido) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Calculando tarifa de envío...");

            let costoFinal = tarifaZona;
            if (montoPedido >= 3000) {
                costoFinal = 0;
            }

            if (balanceCliente < costoFinal) {
                reject(new Error("Balance insuficiente para pagar el envío."));
            } else {
                resolve({ costoFinal });
            }
        }, 800);
    });
}


async function despacharPedido(idMotorista, montoPedido) {
    try {
        // 1. Pide el motorista al Servidor 1 y guarda la ficha en "motoristaListo"
        const motoristaListo = await buscarMotorista(idMotorista);

        // 2. Pasa los 3 datos al Servidor 2 EN EL MISMO ORDEN que sus paréntesis:
        //    (tarifaZona, balanceCliente, montoPedido)
        const reciboEnvio = await calcularEnvio(
            motoristaListo.tarifaZona,
            cliente.balance,
            montoPedido
        );

        // 3. Como nada falló, ahora sí actualizamos los datos reales
        cliente.balance -= reciboEnvio.costoFinal;
        motoristaListo.libre = false;

        // 4. Mostramos el resumen en tabla
        console.table({
            cliente: cliente.nombre,
            motorista: motoristaListo.nombre,
            montoPedido,
            costoEnvio: reciboEnvio.costoFinal,
            balanceRestante: cliente.balance,
            motoristaLibre: motoristaListo.libre,
        });
    } catch (error) {
        console.error("Error:", error.message);
    }
}

// Caso 1: Pedido menor a 3000 (Juan cobra 1500, balance baja de 4000 a 2500)
despacharPedido(1, 2000);

// Caso 2: Motorista ocupado (Pedro tiene libre: false, corta en Servidor 1)
// despacharPedido(2, 2000);

// Caso 3: Pedido de 3000 o más (envío gratis: costoEnvio 0, balance sigue en 4000)
// despacharPedido(3, 3500);