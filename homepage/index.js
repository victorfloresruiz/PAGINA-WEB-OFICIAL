import { destinacionsDestacades, hotelsPopulars, ofertes } from "./data.js";


// DESTINOS
const contenedorDestinos = document.getElementById("destinos");

for (let i = 0; i < destinacionsDestacades.length; i++) {
  const destino = destinacionsDestacades[i];

  contenedorDestinos.innerHTML += `
    <li>
        <img src="${destino.imatgeUrl}" alt="${destino.nom}">
        <h1>${destino.nom}</h1>
        <h2>${destino.propietatsCount} properties</h2>
    </li>
  `;
}


// OFERTAS
const contenedorOfertes = document.getElementById("ofertes");

for (let i = 0; i < ofertes.length; i++) {
  const oferta = ofertes[i];

  contenedorOfertes.innerHTML += `
    <li>
        <img src="${oferta.imatgeUrl}" alt="${oferta.titol}">
        <h1>${oferta.titol}</h1>
        <h2>${oferta.descripcio}</h2>
    </li>
  `;
}


// HOTELES
const contenedorHoteles = document.getElementById("hoteles");

for (let i = 0; i < hotelsPopulars.length; i++) {
  const hotel = hotelsPopulars[i];

  contenedorHoteles.innerHTML += `
    <li>
        <img src="${hotel.imatgeUrl}" alt="${hotel.nom}">
        <h1>${hotel.nom}</h1>
        <h2>${hotel.propietatsCount} properties</h2>
    </li>
  `;
}