//Simula validar credenciales en una API(tarda 1 segundo)
function autenticarUsuario(correo, clave) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!correo || !clave) {
                reject(new Error("Faltan datos: debes enviar correo y contraseña."));

            } else if (correo === "jeurys@dev.com" && clave === "12345") {
                resolve({ token: "TOKEN_SEGURO_9988", userId: 101 });

            } else {
                reject(new Error("Credenciales Invalidas: Correo o contraseña incorrectos"));
            }
        }, 1000)
    })
}

//Simulando buscar el perfil usando el ID obtenido en el paso anterior
function obtenerPerfil(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (userId === 101) {
                resolve({ id: 101, nombre: "Jeurys Duran", plan: "pro", activos: true });
            } else {
                reject(new Error("Usuario no encontrado en la base de datos"))
            }
        }, 1000);
    });
}

//Flujo principal controlado con asyn/await y try/catch
async function iniciarSesion(correo, clave) {
    try {
        console.log(`Intentando iniciar sesion con: ${correo}...`);

        //paso 1: Esperamos el token de acceso
        const sesion = await autenticarUsuario(correo, clave);
        //Paso 2: Usamos el userId para pedir el perfil completo

        console.log("1. Login exitoso. Token recibido:", sesion.token);
        const perfil = await obtenerPerfil(sesion.userId);
        console.log("2. Perfil cargado:", perfil);

    } catch (error) {
        console.error("Error en el proceso de login:", error.message);

    } finally {
        console.log("--- Proceso de autenticacion finalizado ---\n")
    }
} //

//Prueba 1:Caso exitoso
//iniciarSesion("jeurys@dev.com", "12345");

//Pruba 2: Descomenta la linea de abajo para probar cuando falla la contraseña
iniciarSesion("jeurys@dev.com", "clave_mala");