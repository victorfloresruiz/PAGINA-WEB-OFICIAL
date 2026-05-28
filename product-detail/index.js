import { productDetailData } from "./data.js";

const headerInfo = document.getElementById("hotel-header-info");
headerInfo.innerHTML = `
    <div class="propiedad-header">
        <h1 class="titulo-propiedad">${productDetailData.hotel.name}</h1>
        <div class="valoracion-propiedad">
            <span class="estrellas">⭐⭐⭐⭐</span>
            <span class="texto-valoracion">${productDetailData.hotel.rating} (${productDetailData.hotel.reviewsCount} Reviews)</span>
        </div>
        <div class="ubicacion-propiedad">
            <span class="icono-ubicacion"><img src="/product-detail/imagenes/location.png"></span>
            <span>${productDetailData.hotel.address}</span>
        </div>
    </div>
`;

const overview = document.getElementById("hotel-overview");
overview.innerHTML += `<p class="texto-resumen">${productDetailData.hotel.overviewText}</p>`;

const contenedorServicios = document.getElementById("contenedor-servicios");
for (let i = 0; i < productDetailData.topFacilities.length; i++) {
    const servicio = productDetailData.topFacilities[i];
    contenedorServicios.innerHTML += `
        <div class="item-servicio">
            <span class="icono-filtro"><img src="/product-detail/imagenes/${servicio.id}.png"></span>
            <span>${servicio.label}</span>
        </div>
    `;
}

const contenedorLugares = document.getElementById("contenedor-lugares");
for (let i = 0; i < productDetailData.exploreArea.length; i++) {
    const lugar = productDetailData.exploreArea[i];
    contenedorLugares.innerHTML += `
        <li class="item-lugar">
            <span class="icono-filtro"><img src="/product-detail/imagenes/location2.png"></span>
            <span class="nombre-lugar">${lugar.name}</span>
            <span class="distancia-lugar">${lugar.distance}</span>
        </li>
    `;
}

const contenedorHabitaciones = document.getElementById("contenedor-habitaciones");
for (let i = 0; i < productDetailData.rooms.length; i++) {
    const hab = productDetailData.rooms[i];
    
    contenedorHabitaciones.innerHTML += `
        <div class="tarjeta-habitacion">
            <img src="${hab.imatgeUrl}" class="imagen-habitacion">
            <div class="detalles-habitacion">
                <h3 class="titulo-habitacion">${hab.name}</h3>
                <div class="info-habitacion">
                    <span class="item-info-hab"><i class="fa-solid fa-tag"></i> ${hab.currency}${hab.price} / night</span>
                    <span class="item-info-hab"><i class="fa-solid fa-bed"></i> Sleeps ${hab.sleeps}</span>
                </div>
                <div class="info-habitacion">
                    <span class="item-info-hab"><i class="fa-solid fa-thumbs-up"></i> ${hab.beds}</span>
                </div>
                <button class="boton-reservar boton-reservar-azul">Reserve suite</button>
            </div>
        </div>
    `;
}