
// ======================================
// KOHINOOR GARDEN RESTAURANT
// INTERACTIVE WEBSITE
// ======================================


// 1. FOOD IMAGE COLLECTION
const SUPABASE_URL = "https://bqpmsiaceekuufhkunuc.supabase.co";
const SUPABASE_KEY = "sb_publishable_UpomPRyjaEca6sUVxowSDA_E_G9fI_d";
const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
console.log("Supabase library:", typeof window.supabase);
console.log("Supabase client:", supabaseClient ? "Connected" : "Not connected");
// These are illustrative food photographs.
// Replace them with actual restaurant photos
// when available.

const images = {
  soup: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
  veg: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700",
  paneer: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700",
  chicken: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700",
  rice: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700",
  biryani: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=700",
  bread: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700",
  noodles: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=700",
  starter: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=700",
  handi: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700"
};


// 2. MENU DATA
// Sample menu items. Confirm names with the
// restaurant's latest printed menu.

const menu = [

  // SOUPS
  { name: "Tomato Soup", category: "Soups", veg: true, image: "soup" },
  { name: "Sweet Corn Soup", category: "Soups", veg: true, image: "soup" },
  { name: "Hot & Sour Soup", category: "Soups", veg: true, image: "soup" },
  { name: "Chicken Soup", category: "Soups", veg: false, image: "soup" },

  // STARTERS
  { name: "Paneer Chilli", category: "Starters", veg: true, image: "paneer" },
  { name: "Veg Manchurian", category: "Starters", veg: true, image: "starter" },
  { name: "Crispy Corn", category: "Starters", veg: true, image: "starter" },
  { name: "Chicken 65", category: "Starters", veg: false, image: "chicken" },
  { name: "Chicken Chilli", category: "Starters", veg: false, image: "chicken" },
  { name: "Chicken Manchurian", category: "Starters", veg: false, image: "chicken" },

  // MAIN COURSE
  { name: "Paneer Butter Masala", category: "Main Course", veg: true, image: "paneer" },
  { name: "Kadai Paneer", category: "Main Course", veg: true, image: "paneer" },
  { name: "Mix Veg", category: "Main Course", veg: true, image: "veg" },
  { name: "Dal Tadka", category: "Main Course", veg: true, image: "veg" },
  { name: "Chicken Kassa", category: "Main Course", veg: false, image: "chicken" },
  { name: "Chicken Masala", category: "Main Course", veg: false, image: "chicken" },
  { name: "Mutton Masala", category: "Main Course", veg: false, image: "handi" },

  // BIRYANI
  { name: "Veg Biryani", category: "Biryani", veg: true, image: "biryani" },
  { name: "Chicken Biryani", category: "Biryani", veg: false, image: "biryani" },
  { name: "Mutton Biryani", category: "Biryani", veg: false, image: "biryani" },

  // BREADS
  { name: "Butter Naan", category: "Breads", veg: true, image: "bread" },
  { name: "Plain Naan", category: "Breads", veg: true, image: "bread" },
  { name: "Tandoori Roti", category: "Breads", veg: true, image: "bread" },
  { name: "Butter Roti", category: "Breads", veg: true, image: "bread" },

  // RICE
  { name: "Steamed Rice", category: "Rice", veg: true, image: "rice" },
  { name: "Jeera Rice", category: "Rice", veg: true, image: "rice" },
  { name: "Veg Fried Rice", category: "Rice", veg: true, image: "rice" },
  { name: "Chicken Fried Rice", category: "Rice", veg: false, image: "rice" },

  // CHINESE
  { name: "Veg Chowmein", category: "Chinese", veg: true, image: "noodles" },
  { name: "Chicken Chowmein", category: "Chinese", veg: false, image: "noodles" },
  { name: "Veg Hakka Noodles", category: "Chinese", veg: true, image: "noodles" },
  { name: "Chicken Hakka Noodles", category: "Chinese", veg: false, image: "noodles" },

  // BAMBOO & HANDI
  { name: "Handi Chicken Masala", category: "Bamboo & Handi", veg: false, image: "handi" },
  { name: "Bamboo Chicken", category: "Bamboo & Handi", veg: false, image: "handi" }

];

// TABLE DETECTION
const urlParams = new URLSearchParams(window.location.search);

const tableNumber = urlParams.get("table") || null;

console.log(
  "Customer table:",
  tableNumber || "No table selected"
);

// 3. WEBSITE STATE

let activeCategory = "All";
let searchText = "";
let vegOnly = false;
let favouritesOnly = false;

let favourites = new Set();
let basket = [];


// 4. GET HTML ELEMENTS

const foodGrid = document.getElementById("foodGrid");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

const vegToggle = document.getElementById("vegToggle");
const favouriteToggle = document.getElementById("favouriteToggle");

const basketButton = document.getElementById("basketButton");
const basketCount = document.getElementById("basketCount");

const modalOverlay = document.getElementById("modalOverlay");
const modalContent = document.getElementById("modalContent");


// 5. RENDER FOOD MENU

function renderMenu() {

  foodGrid.innerHTML = "";

  const filteredMenu = menu.filter(item => {

    const matchesCategory =
      activeCategory === "All" ||
      item.category === activeCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(searchText.toLowerCase());

    const matchesVeg =
      !vegOnly || item.veg;

    const matchesFavourite =
      !favouritesOnly || favourites.has(item.name);

    return (
      matchesCategory &&
      matchesSearch &&
      matchesVeg &&
      matchesFavourite
    );

  });

  resultCount.textContent = filteredMenu.length;

  emptyState.hidden = filteredMenu.length !== 0;

  filteredMenu.forEach((item, index) => {

    const card = document.createElement("article");
    card.className = "menu-card";

    const image = images[item.image] || images.veg;

    const isFavourite = favourites.has(item.name);

    card.innerHTML = `
      <div class="food-image-wrap">

        <img
          src="${image}"
          alt="${item.name}"
          loading="lazy"
        >

        <span class="food-category">
          ${item.category}
        </span>

        <button
          class="fav-btn ${isFavourite ? "active" : ""}"
          data-favourite="${item.name}"
          aria-label="Add ${item.name} to favourites"
        >
          ${isFavourite ? "♥" : "♡"}
        </button>

      </div>

      <div class="food-card-content">

        <h3>${item.name}</h3>

        <p>
          ${item.veg ? "Vegetarian selection" : "Non-vegetarian selection"}
          · Prepared for a delicious experience.
        </p>

        <div class="food-card-bottom">

          <span class="price-note">
            Ask for today's price
          </span>

          <button
            class="add-btn"
            data-add="${item.name}"
          >
            + Select
          </button>

        </div>

      </div>
    `;

    foodGrid.appendChild(card);

    // Animate each card into view.
    setTimeout(() => {
      card.classList.add("visible");
    }, Math.min(index * 45, 350));

    // Image fallback.
    const cardImage = card.querySelector("img");

    cardImage.addEventListener("error", () => {
      cardImage.src = images.veg;
    }, { once: true });

  });

}


// 6. CATEGORY FILTERS

document.querySelectorAll(".category-btn").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll(".category-btn").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    activeCategory = button.dataset.category;

    renderMenu();

  });

});


// 7. SEARCH

searchInput.addEventListener("input", event => {

  searchText = event.target.value.trim();

  document.getElementById("clearSearch").style.display =
    searchText ? "block" : "none";

  renderMenu();

});

document.getElementById("clearSearch").addEventListener("click", () => {

  searchInput.value = "";
  searchText = "";

  document.getElementById("clearSearch").style.display = "none";

  renderMenu();

});


// 8. VEG FILTER

vegToggle.addEventListener("click", () => {

  vegOnly = !vegOnly;

  vegToggle.classList.toggle("active", vegOnly);
  vegToggle.setAttribute("aria-pressed", String(vegOnly));

  renderMenu();

});


// 9. FAVOURITES FILTER

favouriteToggle.addEventListener("click", () => {

  favouritesOnly = !favouritesOnly;

  favouriteToggle.classList.toggle("active", favouritesOnly);
  favouriteToggle.setAttribute("aria-pressed", String(favouritesOnly));

  renderMenu();

});


// 10. FOOD CARD BUTTONS

foodGrid.addEventListener("click", event => {

  const favouriteButton = event.target.closest("[data-favourite]");

  if (favouriteButton) {

    const name = favouriteButton.dataset.favourite;

    if (favourites.has(name)) {
      favourites.delete(name);
    } else {
      favourites.add(name);
    }

    renderMenu();
    return;

  }

  const addButton = event.target.closest("[data-add]");

  if (addButton) {

    const name = addButton.dataset.add;

    basket.push(name);

    updateBasket();

    addButton.textContent = "✓ Added";

    setTimeout(() => {
      if (addButton.isConnected) {
        addButton.textContent = "+ Select";
      }
    }, 1000);

  }

});


// 11. BASKET UPDATE

function updateBasket() {

  basketCount.textContent = basket.length;

}


// 12. OPEN MODAL

function openModal() {

  modalOverlay.classList.add("open");
  modalOverlay.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

}

function closeModal() {

  modalOverlay.classList.remove("open");
  modalOverlay.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

}

document.getElementById("modalClose").addEventListener("click", closeModal);

modalOverlay.addEventListener("click", event => {

  if (event.target === modalOverlay) {
    closeModal();
  }

});

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeModal();
  }

});


// 13. ORDER ENQUIRY BASKET

basketButton.addEventListener("click", () => {

  renderBasketModal();
  openModal();

});


function renderBasketModal() {

  const itemsHTML = basket.length
    ? basket.map((name, index) => `
        <div class="modal-list-item">
          <span>${index + 1}. ${name}</span>
          <button
            class="remove-item"
            data-remove="${index}"
            aria-label="Remove ${name}"
          >×</button>
        </div>
      `).join("")
    : `<div class="modal-empty">Your selection is empty. Explore the menu to add dishes.</div>`;

  modalContent.innerHTML = `

    <span class="eyebrow">YOUR FOOD SELECTION</span>

    <h2>My selection.</h2>

    <p>
      Review your selected dishes and prepare an enquiry.
      This does not place an order.
    </p>

    <div class="modal-list">
      ${itemsHTML}
    </div>

    <button class="primary-btn" id="sendBasket" style="width:100%;justify-content:center;">
      Share Enquiry ↗
    </button>

  `;

  modalContent.querySelectorAll("[data-remove]").forEach(button => {

    button.addEventListener("click", () => {

      const index = Number(button.dataset.remove);

      basket.splice(index, 1);

      updateBasket();
      renderBasketModal();

    });

  });

  document.getElementById("sendBasket").addEventListener("click", () => {

    if (basket.length === 0) {
      alert("Please select at least one dish first.");
      return;
    }

    const message =
      "Hello Kohinoor Garden Restaurant! I would like to enquire about these dishes:\n\n" +
      basket.map((name, index) => `${index + 1}. ${name}`).join("\n") +
      "\n\nPlease share availability and prices.";

    shareMessage(message);

  });

}


// 14. TABLE ENQUIRY

document.getElementById("reservationBtn").addEventListener("click", () => {

  modalContent.innerHTML = `

    <span class="eyebrow">PLAN YOUR VISIT</span>

    <h2>Table enquiry.</h2>

    <p>
      Fill in your details to prepare a reservation enquiry.
      Availability must be confirmed by the restaurant.
    </p>

    <form class="modal-form" id="reservationForm">

      <label>
        Your name
        <input type="text" name="name" placeholder="Enter your name" required>
      </label>

      <label>
        Number of guests
        <select name="guests" required>
          <option value="">Select guests</option>
          <option>1</option>
          <option>2</option>
          <option>3</option>
          <option>4</option>
          <option>5</option>
          <option>6</option>
          <option>7+</option>
        </select>
      </label>

      <label>
        Preferred date
        <input type="date" name="date" required>
      </label>

      <label>
        Preferred time
        <input type="time" name="time" required>
      </label>

      <button type="submit" class="primary-btn">
        Prepare Enquiry ↗
      </button>

    </form>

  `;

  openModal();

  const dateInput = modalContent.querySelector('input[name="date"]');

  const today = new Date();
  const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  dateInput.min = localToday;

  document.getElementById("reservationForm").addEventListener("submit", event => {

    event.preventDefault();

    const form = new FormData(event.target);

    const message =
      `Hello Kohinoor Garden Restaurant!\n\n` +
      `I would like to enquire about a table.\n\n` +
      `Name: ${form.get("name")}\n` +
      `Guests: ${form.get("guests")}\n` +
      `Date: ${form.get("date")}\n` +
      `Time: ${form.get("time")}\n\n` +
      `Please confirm availability.`;

    shareMessage(message);

  });

});


// 15. SHARE MESSAGE

function shareMessage(message) {

  const url =
    "https://wa.me/?text=" + encodeURIComponent(message);

  window.open(url, "_blank", "noopener,noreferrer");

}


// 16. RESET FILTERS

document.getElementById("resetFilters").addEventListener("click", () => {

  activeCategory = "All";
  searchText = "";
  vegOnly = false;
  favouritesOnly = false;

  searchInput.value = "";

  vegToggle.classList.remove("active");
  favouriteToggle.classList.remove("active");

  vegToggle.setAttribute("aria-pressed", "false");
  favouriteToggle.setAttribute("aria-pressed", "false");

  document.getElementById("clearSearch").style.display = "none";

  document.querySelectorAll(".category-btn").forEach(button => {
    button.classList.toggle("active", button.dataset.category === "All");
  });

  renderMenu();

});


// 17. MOBILE NAVIGATION

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");

mobileMenuBtn.addEventListener("click", () => {

  mobileNav.classList.toggle("open");

  mobileMenuBtn.textContent =
    mobileNav.classList.contains("open") ? "×" : "☰";

});

mobileNav.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    mobileNav.classList.remove("open");
    mobileMenuBtn.textContent = "☰";

  });

});


// 18. SCROLL PROGRESS + NAVBAR

const scrollProgress = document.getElementById("scrollProgress");
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollable > 0
    ? (window.scrollY / scrollable) * 100
    : 0;

  scrollProgress.style.width = progress + "%";

  navbar.classList.toggle("scrolled", window.scrollY > 20);

}, { passive: true });


// 19. SCROLL REVEAL ANIMATION

const revealObserver = new IntersectionObserver((entries, observer) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");

      observer.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});


// 20. FOOTER YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// 21. INITIALISE WEBSITE

renderMenu();
updateBasket();

console.log("Kohinoor Garden Restaurant website loaded successfully!");