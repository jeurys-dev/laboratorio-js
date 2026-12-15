const doctores = [
    { id: 1, nombre: "Pacheco", activo: true, tarifaConsulta: 5000 },
    { id: 2, nombre: "Rafel", activo: false, tarifaConsulta: 4500 },
    { id: 3, nombre: "Pedro", activo: true, tarifaConsulta: 6000 },

];
const clientes = { cliente: "Jose", seguroMedico: true, porcentajeSeguro: 0.50, balanceDisponible: 5000 };

//Servidor 1: Encontrar doctor
function encontrarDoctor(doctorId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const doctorEncontrado = doctores.find((doc) => doc.id === doctorId);
            if (!doctorEncontrado) {
                reject(new Error("Ese doctor no existe"));
            } else if (!doctorEncontrado.activo) {
                reject(new Error("El doctor no esta disponible por el momento"));
            } else {
                resolve(doctorEncontrado);
            }
        }, 1000);
    })
};
//Servidor 2: Ver si el seguro cubre
function cobrarConsulta(datosPaciente, precioConsulta) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Viendo si tiene cobertura...");
            const descuento = precioConsulta * datosPaciente.porcentajeSeguro;
            const totalPagar = precioConsulta - descuento;

            if (datosPaciente.balanceDisponible < totalPagar) {
                reject(new Error("Balance insuficiente."));
            } else {
                resolve({
                    pagadoPorPaciente: totalPagar,
                    cubiertoPorSeguro: descuento
                });
            }
        }, 800);
    })

}

//El orquestador
async function agendarCita(idDoctorElegido) {
    try {
        const doctorListo = await encontrarDoctor(idDoctorElegido);
        const factura = await cobrarConsulta(clientes, doctorListo.tarifaConsulta);
        clientes.balanceDisponible -= factura.pagadoPorPaciente;
        doctorListo.activo = false;
        console.table({
            paciente: clientes.cliente,
            doctor: doctorListo.nombre,
            precioConsulta: doctorListo.tarifaConsulta,
            coberturaSeguro: `${factura.porcentajeAplicado * 100}%`,
            pagoPaciente: factura.pagadoPorPaciente,

            balanceRestante: clientes.balanceDisponible
        });

    } catch (error) {
        console.error("Error:", error.message);
    }
}

agendarCita(3);