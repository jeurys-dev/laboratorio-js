//Lista de usuarios
const usuarios = [{
    id: 1,
    nombre: "Carlos",
    plan: "gratis",
    activo: true
}, {
    id: 2,
    nombre: "Maria",
    plan: "pro",
    activo: true
}, {
    id: 3,
    nombre: "Pedro",
    plan: "pro",
    activo: false
}, {
    id: 4,
    nombre: "Ana",
    plan: "pro",
    activo: true,
}];

//1..filter() crea una lista nueva SOLO con los que cumplen la condicion

const usuariosProActivos = usuarios.filter((usuario) => {
    return usuario.plan === "pro" && usuario.activo === true;
});

//2..map() transforma cada elemento de la lista (aqui solo extraemos los nombres)

const nombresVIP = usuariosProActivos.map((usuario) => {
    return usuario.nombre;
});

console.log("Usuarios VIP activos:", nombresVIP);