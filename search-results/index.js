import { searchResultsData } from "./data.js";

document.getElementById("total-results").textContent = 
  `${searchResultsData.totalResults} search results found`;

const contenedorHoteles = document.getElementById("resultados-hoteles");

for (let i = 0; i < searchResultsData.results.length; i++) {
  const hotel = searchResultsData.results[i];

  contenedorHoteles.innerHTML += `
    <div class="tarjeta-hotel">
      <img src="${hotel.imatgeUrl}" alt="${hotel.name}" class="imagen-hotel">
      
      <div class="info-hotel">
        <h2>${hotel.name}</h2>
        
        ${hotel.badge ? `<span class="etiqueta-promocion naranja">${hotel.badge}</span>` : ""}
        
        <div class="estrellas">
            ⭐⭐⭐⭐⭐ ${hotel.rating} (${hotel.reviewsCount} Reviews)
        </div>
        
        <p class="subtitulo-hotel">Live a little and celebrate with champagne</p>
        <p class="descripcion-hotel">${hotel.description}</p>
        
        <button class="boton-azul">See availability</button>
      </div>

      <div class="precio-hotel">
        ${hotel.oldPrice ? `<span class="precio-anterior">${hotel.oldPrice}</span>` : ""}
        
        <span class="precio">${hotel.pricePerNight}</span>
        <span class="texto-habitacion">1 room 2 days</span>
        <span class="nota-precio">Includes taxes and fees</span>
      </div>
    </div>
  `;
}