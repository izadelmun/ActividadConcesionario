const listaCoches = [
    { nombre: "Tesla Model S", imagen: "img/tesla_model_s.jpg" },
    { nombre: "Audi R8", imagen: "img/audi_r8.jpg" },
    { nombre: "BMW M5", imagen: "img/bmw_m5.jpg" },
    { nombre: "Mercedes Clase A", imagen: "img/mercedes_clasea.jpeg" },
    { nombre: "Porsche 911", imagen: "img/porsche_911.jpg" },
    { nombre: "Ferrari F8", imagen: "img/ferrari_f8.jpg" },
    { nombre: "Lamborghini Huracán", imagen: "img/lamborghini_huracan.jpg" },
    { nombre: "Ford Mustang", imagen: "img/ford_mustang.jpg" }
];

const contenedor = document.getElementById("contenedor");

for (let i = 0; i < listaCoches.length; i++) {
    contenedor.innerHTML += `
        <div class="tarjeta">
            <img src="${listaCoches[i].imagen}" alt="${listaCoches[i].nombre}">
            <h2>${listaCoches[i].nombre}</h2>
        </div>
    `;
}