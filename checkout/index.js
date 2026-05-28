import { checkoutData } from "./data.js";


// ROOM
document.getElementById("roomLabel").textContent =
  checkoutData.room.roomLabel;

document.getElementById("roomSummary").textContent =
  checkoutData.room.summary;


// POLICY LIST
const policyList = document.getElementById("policyList");

for (let i = 0; i < checkoutData.policyItems.length; i++) {
  policyList.innerHTML += `
    <li>${checkoutData.policyItems[i]}</li>
  `;
}


// HOTEL INFO
const hotel = checkoutData.summaryCard;

document.getElementById("hotelName").textContent = hotel.hotelName;

document.getElementById("hotelRating").textContent =
  `${hotel.rating} (${hotel.reviewsCount} Reviews)`;

document.getElementById("hotelPolicy").textContent = hotel.policy;

document.getElementById("checkIn").textContent = hotel.checkIn;

document.getElementById("checkOut").textContent = hotel.checkOut;

document.getElementById("stayNights").textContent =
  `${hotel.stayNights} night stay`;


// PRICE DETAILS
const priceItems = document.getElementById("priceItems");
const priceData = checkoutData.priceDetails;

for (let i = 0; i < priceData.items.length; i++) {
  const item = priceData.items[i];

  priceItems.innerHTML += `
    <div class="precio-fila">
      <span>${item.description}</span>
      <span>${priceData.currency} ${item.amount}</span>
    </div>
  `;
}

// TOTAL
document.getElementById("totalPrice").textContent =
  `${priceData.currency}${priceData.total}`;