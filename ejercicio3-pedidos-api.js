const inventario = [
    { id: 1, nombre: "Laptop Pro", stock: 3, precio: 45000 },
    { id: 2, nombre: "Mouse Inalambrico", stock: 0, precio: 1200 },
    { id: 3, nombre: "Audifonos Studio", stock: 5, precio: 3500 },
];

function verificarDisponibilidad(productoId, cantidadSolicitada) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
                const producto = inventario.find((item) => item.id === productoId);
                if (!producto) {
                    reject(new Error(`El producto con ID ${productoId} no existe`));

                } else if (producto.stock < cantidadSolicitada) {
                    reject(new Error(`Stock insuficiente para ${producto.nombre}. Disponible: ${producto.stock}.`));
                } else {
                    resolve(producto);
                }
            },
            1000);
    })
}

async function crearPedido(productoId, cantidad) {
    try {
        console.log(`Verificando inventario para producto ID ${productoId}...`);
        const producto = await verificarDisponibilidad(productoId, cantidad);
        const totalPagar = producto.precio * cantidad;

        producto.stock -= cantidad;

        console.log("Pedido creado con exito:");
        console.table({
            producto: producto.nombre,
            cantidad,
            totalPagar: `RD$${totalPagar}`,
            stockRestante: producto.stock,
        });

    } catch (error) {
        console.error("No se pudo completar el pedido", error.message);
    }
}

//Prueba 1 Pedido valido (2 audifonos)
// crearPedido(3, 2);

//Prueba 2 Descomenta para probar producto sin stock(Mouse)
crearPedido(2, 1);