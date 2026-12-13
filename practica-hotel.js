const habitaciones = [{
    numero: 101,
    disponible: true,
    precioNoche: 3500
}, {
    numero: 102,
    disponible: false,
    precioNoche: 4200
}, {
    numero: 103,
    disponible: true,
    precioNoche: 5500
}];

function verificarHabitacion(numeroBuscado) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const habitacionEncontrada = habitaciones.find((habitacion) => habitacion.numero === numeroBuscado);
            if (!habitacionEncontrada) {
                reject(new Error("Esa habitacion no existe."));
            } else if (!habitacionEncontrada.disponible) {
                reject(new Error("Esa habitacion ya esta ocupada"));

            } else {
                resolve(habitacionEncontrada);
            }
        }, 1000);
    });
}

function confirmarReserva(habitacion, noches) {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            if (noches <= 0) {
                reject(new Error("La cantidad de noches debe ser mayor a cero"));
            } else {
                habitacion.disponible = false;
                resolve({ habitacion: habitacion.numero, noches, precioNoche: habitacion.precioNoche, totalPagar: habitacion.precioNoche * noches });
            }
        }, 1000);
    })
}

//El orquestadoras
async function reservar(numero, noches) {
    try {
        console.log("Verificando disponibilidad...")
        const hab = await verificarHabitacion(numero);
        const factura = await confirmarReserva(hab, noches);
        console.table(factura);
    } catch (error) {
        console.error(error.message);
    } finally {
        console.log("----Proceso de reserva finalizado---- \n");
    }
}

//Pruebas

//1. Habitacion inexistente
// reservar(999, 2);
//2. Habitacion Ocupada
// reservar(102, 2);
//3. Noches Invalidas
// reservar(101, 0);
//4. Reserva exitosa
reservar(103, 3);