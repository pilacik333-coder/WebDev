function ContactUs() {
    const form = document.getElementById("contactForm");
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
}

function filterPlaces() {
    const search = document.getElementById("search").value.toLowerCase();
    const category = document.getElementById("category").value;
    let total = 0;

    for (const card of document.querySelectorAll(".card")) {
    const words = (card.textContent + " " + card.dataset.keywords).toLowerCase();
    const matchingCategory = category === "All" || category === card.dataset.category;
    if (words.includes(search) && matchingCategory) {
      card.hidden = false;
      total++;
    } else {
      card.hidden = true;
    }
}
document.getElementById("results").textContent = "Places found: " + total;
}


function showDetails(button, id) {
  const description = document.getElementById(id);
  description.hidden = !description.hidden;
  button.setAttribute("aria-expanded", !description.hidden);
  if (description.hidden) {
    button.textContent = "View details";
  } else {
    button.textContent = "Hide details";
  }
}

// Favourites
const storageKey = "dobre-miasto-favourites";
let favourites = [];

function toggleFavourite(id) {
  const position = favourites.indexOf(id);
  if (position === -1) {
    favourites.push(id);            // Dodaj miejsce do listy.
  } else {
    favourites.splice(position, 1); // Usuń jedno miejsce z listy.
  }
  localStorage.setItem(storageKey, JSON.stringify(favourites));
  showFavourites();
}

function showFavourites() {
  document.getElementById("count").textContent = favourites.length;

  for (const button of document.querySelectorAll(".save")) {
    const saved = favourites.includes(button.dataset.place);
    if (saved) {
      button.textContent = "Remove from favourites";
    } else {
      button.textContent = "Save";
    }
  }

  for (const item of document.querySelectorAll(".saved-place")) {
    item.hidden = !favourites.includes(item.id);
  }
  const empty = document.getElementById("empty");
  if (empty) empty.hidden = favourites.length > 0;
}


window.addEventListener("pageshow", function () {
  const stored = localStorage.getItem(storageKey);
  if (stored) favourites = JSON.parse(stored);
  showFavourites();
});

//contact us form validation
function checkEnquiry() {
  const message = document.getElementById("message").value.trim();
  const feedback = document.getElementById("feedback");
  if (message.length < 10) {
    feedback.textContent = "Please enter at least 10 characters.";
  } else {
    feedback.textContent = "Your enquiry passed the checks.";
  }
  return false; // Zatrzymaj formularz na stronie.
}


//banners slideshow
let banners = [
  "media/images/town.jpg",
  "media/images/basilica.jpg",
  "media/images/basilica_winter.jpg",
  "media/images/chapel.jpg",
  "media/images/river.jpg"
];
let currentBanner = 0;

function showNextBanner() {
  currentBanner++;
  if (currentBanner >= banners.length) {
    currentBanner = 0;
  }
  document.getElementsByClassName("banners")[0].src = banners[currentBanner];
}
  setInterval(showNextBanner, 5000); // Change banner every 5 seconds


  //nearby map slideshow on mouseover
  let nearbyMaps = [
    "media/images/NearBy/near_by_map.jpg"];

    function PicturesOnMap() {

    }