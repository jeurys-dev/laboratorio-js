const carros = [
    { id: 101, modelo: "Hyundai Sonata", precioDia: 2500, disponible: true },
    { id: 102, modelo: "Honda CR-V", precioDia: 4500, disponible: false },
    { id: 103, modelo: "Kia Picanto", precioDia: 1800, disponible: true },
    { id: 104, modelo: "Toyota Prado", precioDia: 8500, disponible: true }
];

//1. .filter()

const carrosEconomicos = carros.filter((carro) => {
    return carro.disponible === true && carro.precioDia <= 3000;
})

//2. .map()
const mensajesOferta = carrosEconomicos.map((carro) => {
    return carro.modelo + "- RD$" + carro.precioDia + "/dia";
});
//3. .find()
const carroLujo = carros.find((carro) => {
    return carro.id === 104;
});


console.log("1. Económicos disponibles:", carrosEconomicos);
console.log("2. Carteles de oferta:", mensajesOferta);
console.log("3. Carro encontrado por ID:", carroLujo.modelo);