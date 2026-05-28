import { myTripsData } from "./data.js";


const contenedorViajes = document.getElementById("contenedor-viajes");

for (let i = 0; i < myTripsData.trips.length; i++) {
    const viaje = myTripsData.trips[i];

    contenedorViajes.innerHTML += `
        <div class="tarjeta">
            <div class="imagen-viaje">
                <img src="/mytrips/imagenes/trips-arriba.png" alt="${viaje.hotelName}">
            </div>
            <div class="detalles">
                <h3 class="nombre-hotel">${viaje.hotelName}</h3>
                <div class="valoracion">
                    <span class="estrellas">&#9733;&#9733;&#9733;&#9733;&#9734;</span>
                    <span class="resenas">${viaje.rating} (${viaje.reviewsCount} Reviews)</span>
                </div>
                <p class="politica-reembolso">${viaje.policy}</p>
                <p class="info-entrada">Check in: ${viaje.checkIn}</p>
                <p class="info-entrada">Check out: ${viaje.checkOut}</p>
                <p class="duracion-estancia">${viaje.stayNights} night stay</p>
            </div>
            <div class="precio-viaje">
                <p class="info-habitacion">${viaje.rooms} room ${viaje.stayNights} days</p>
                <div class="contenedor-precio">
                    <span class="precio-anterior">${viaje.currency}${viaje.oldPrice}</span>
                    <span class="precio-nuevo">${viaje.currency}${viaje.price}</span>
                </div>
                <p class="info-impuestos">Includes taxes and fees</p>
                <a href="#" class="boton-ver-detalles">View trip details</a>
            </div>
        </div>
    `;
}


const contenedorHistorial = document.getElementById("contenedor-historial");

for (let i = 0; i < myTripsData.suggestedDestinations.length; i++) {
    const destino = myTripsData.suggestedDestinations[i];

    contenedorHistorial.innerHTML += `
        <div class="tarjeta-destino">
            <div class="imagen-destino">
                <img src="${destino.imatgeUrl}" alt="${destino.nom}">
            </div>
            <h3 class="nombre-destino">${destino.nom}</h3>
            <p class="cantidad-propiedades">${destino.propietatsCount} properties</p>
        </div>
    `;
}