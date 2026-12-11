function prepararCafe(hayLeche) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (hayLeche === true) {
                resolve("Tu cafe con leche esta listo");

            } else {
                reject(new Error("Lo siento se acabo la leche"));
            }
        }, 2000);
    });
}

async function pedirEnCafeteria() {
    try {
        console.log("Pidiendo cafe (esperando 2 segundos),...");
        const pedido = await prepararCafe(false);
        console.log(pedido);
    } catch (error) {
        console.log(error.message);
    }
}

pedirEnCafeteria();