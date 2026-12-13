//Base de datos simulada
usuariosRegistrados = [
    "ana@gmail.com", "luis@gmail.com"
];


//El servicio /Promesas
function registrarUsuario(correo, clave) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (clave.length < 6) {
                reject(new Error("La contraseña debe tener al menos 6 caracteres"));

            } else if (usuariosRegistrados.includes(correo) === true) {
                reject(new Error("Este correo ya esta registrado"));

            } else {
                usuariosRegistrados.push(correo);
                resolve({
                    mensaje: "Usuario creado con exito",
                    correo,
                    totalUsuarios: usuariosRegistrados.length
                });
            }


        }, 1000);
    })

}

//El orquestador
async function procesarRegistro(correo, clave) {
    try {
        console.log("Registrando usuario...")
        const resultado = await registrarUsuario(correo, clave);
        console.log(resultado);
    } catch (error) {
        console.log("Se ha producido un error:", error.message);
    } finally {
        console.log("-----Proceso terminado---\n");

    }
}

//Pruebas

//Clave corta
// procesarRegistro("nuevo@mail.com", "123");
//Correo repetido
// procesarRegistro("ana@gmail.com", "123456");
//Registro Valido
procesarRegistro("jeurys@mail.com", "123456");