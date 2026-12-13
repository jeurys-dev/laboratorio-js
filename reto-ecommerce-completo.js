const cliente = { id: 1, nombre: "Jeurys Duran", saldo: 25000, activo: true };
const catalogo = [
    { id: 1, nombre: "Teclado Mecanico", precio: 4500, stock: 4 },
    { id: 2, nombre: "Mouse Gamer", precio: 1800, stock: 0 },
    { id: 3, nombre: "Laptop Pro", precio: 48000, stock: 2 }

];
//Servicio 1:
function verificarUsuario(usuario) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Buscando producto....");

            if (!usuario.activo) {
                reject(new Error("Tu cuenta esta suspendida."));

            } else {
                resolve(usuario);
            };
        }, 1000);
    })
}

//Servicio 2
function reservarProducto(productoId, cantidad) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const productoEncontrado = catalogo.find((producto) => producto.id === productoId);
            if (!productoEncontrado) {
                reject(new Error("El producto no existe"));

            } else if (cantidad <= 0) {
                reject(new Error("La cantidad debe ser mayor a cero."));
            } else if (productoEncontrado.stock < cantidad) {
                reject(new Error("Stock insuficiente para este producto."));
            } else {
                resolve({
                    producto: productoEncontrado,
                    cantidad,
                    totalPagar: productoEncontrado.precio * cantidad
                });
            }
        }, 1000);
    })
}

//Servicio 3
function procesarPago(usuario, totalPagar) {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            if (usuario.saldo < totalPagar) {
                reject(new Error("Saldo insuficiente para completar la compra."));
            } else {
                usuario.saldo -= totalPagar
                resolve({
                    transaccionId: "ORD-" + Math.floor(Math.random() * 100000),
                    montoCobrado: totalPagar,
                    nuevoSaldo: usuario.saldo
                });
            }
        }, 1000);
    })
}

//Orquestador
async function comprarEnTienda(productoId, cantidad) {
    try {
        const usuarioValido = await verificarUsuario(cliente);
        const orden = await reservarProducto(productoId, cantidad);
        const recibo = await procesarPago(usuarioValido, orden.totalPagar);
        orden.producto.stock -= orden.cantidad;
        console.table({
            transaccionId: recibo.transaccionId,
            producto: orden.producto.nombre,
            cantidad: orden.cantidad,
            montoCobrado: recibo.montoCobrado,
            nuevoSaldo: recibo.nuevoSaldo,
            stockRestante: orden.producto.stock
        });

    } catch (error) {
        console.error(error.message);
    } finally {
        console.log("--- Compra finalizada ---\n");
    }
}

//Pruebas
//1. Sin Stock
// comprarEnTienda(2, 1);
//2.Saldo Insuficiente
// comprarEnTienda(3, 1);
//3. Compra Exitosa
comprarEnTienda(1, 2);