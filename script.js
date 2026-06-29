/* script.js */

# /*

# EDIT EVERYTHING HERE (MAIN CONFIG)

*/

const WEDDING_CONFIG = {
groomName: "Groom Name",
brideName: "Bride Name",

eventDate: "2026-12-31T19:00:00", // ISO format (important for countdown)

venueName: "Banquet Hall Name",
venueAddress: "Full Address Goes Here",

invitationMessage:
"We request the honor of your presence at our Waleema ceremony.",

whatsappNumber: "94700000000", // include country code, no +

mapEmbedURL:
"https://www.google.com/maps/embed?pb=YOUR_MAP_EMBED_CODE"
};

# /*

# AUTO POPULATE CONTENT

*/

document.getElementById("groomName").innerText = WEDDING_CONFIG.groomName;
document.getElementById("brideName").innerText = WEDDING_CONFIG.brideName;

document.getElementById("venueName").innerText = WEDDING_CONFIG.venueName;
document.getElementById("venueAddress").innerText = WEDDING_CONFIG.venueAddress;

document.getElementById("invitationMessage").innerText =
WEDDING_CONFIG.invitationMessage;

document.getElementById("mapFrame").src = WEDDING_CONFIG.mapEmbedURL;

document.getElementById("rsvpBtn").href =
"https://wa.me/" + WEDDING_CONFIG.whatsappNumber;

# /*

# COUNTDOWN TIMER (optional enhancement)

*/

const countdownContainer = document.createElement("div");
countdownContainer.style.marginTop = "20px";
countdownContainer.style.fontSize = "18px";
countdownContainer.style.fontWeight = "500";

document.querySelector(".hero .content").appendChild(countdownContainer);

function updateCountdown() {
const target = new Date(WEDDING_CONFIG.eventDate).getTime();
const now = new Date().getTime();
const diff = target - now;

if (diff <= 0) {
countdownContainer.innerText = "The event is live now";
return;
}

const days = Math.floor(diff / (1000 * 60 * 60 * 24));
const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
const minutes = Math.floor((diff / (1000 * 60)) % 60);
const seconds = Math.floor((diff / 1000) % 60);

countdownContainer.innerText =
`${days}d ${hours}h ${minutes}m ${seconds}s remaining`;
}

setInterval(updateCountdown, 1000);
updateCountdown();

# /*

# SMOOTH SCROLL (enhancement)

*/

document.querySelectorAll("a[href^='#']").forEach((anchor) => {
anchor.addEventListener("click", function (e) {
e.preventDefault();
document.querySelector(this.getAttribute("href")).scrollIntoView({
behavior: "smooth"
});
});
});
