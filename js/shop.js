document.getElementById("menu-toggle").addEventListener("click", function () {
  const menu = document.getElementById("mobile-menu");
  menu.classList.toggle("hidden");
});

// ✅ Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// ✅ Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCN8LepeCQKVknxPlA00KYBKklJyv3-aww",
  authDomain: "booknest-website.firebaseapp.com",
  projectId: "booknest-website",
  storageBucket: "booknest-website.firebasestorage.app",
  messagingSenderId: "596408003879",
  appId: "1:596408003879:web:52d3c6a6206c10b669cd02",
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ✅ Newsletter form submit
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("newsletterForm");
  const emailInput = document.getElementById("newsletterEmail");

  if (!form || !emailInput) {
    console.error("Newsletter form or input not found!");
    return;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    if (!email) {
      alert("Please enter a valid email.");
      return;
    }

    try {
      await addDoc(collection(db, "subscribers"), {
        email,
        subscribedAt: new Date(),
      });
      alert("Thanks for subscribing!");
      emailInput.value = "";
    } catch (error) {
      console.error("Error subscribing:", error);
      alert("Something went wrong. Please try again.");
    }
  });
});

// Genre Filter
document.querySelectorAll(".genre-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const genre = button.getAttribute("data-genre");
    const books = document.querySelectorAll(".book-card");

    books.forEach((book) => {
      const bookGenre = book.getAttribute("data-genre");
      if (genre === "all" || genre === bookGenre) {
        book.style.display = "block";
      } else {
        book.style.display = "none";
      }
    });
  });
});

// shop.js – Add to Cart and Wishlist functionality

// Grab all book cards
const bookCards = document.querySelectorAll(".book-card");

bookCards.forEach((card) => {
  const title = card.querySelector("h3").textContent;
  const author = card.querySelector("p.text-sm").textContent.replace("by ", "");
  const price = parseFloat(
    card
      .querySelector(".text-purple-600.font-bold")
      .textContent.replace("$", "")
  );
  const image = card.querySelector("img").getAttribute("src");

  const addToCartBtn = card.querySelector("button.bg-purple-600");
  const wishlistBtn = card.querySelector("button.bg-gray-200");

  // Add to Cart logic
  addToCartBtn.addEventListener("click", () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingIndex = cart.findIndex((item) => item.title === title);

    if (existingIndex !== -1) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({
        title,
        author,
        price,
        image,
        quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${title} added to cart!`);
  });

  // Add to Wishlist logic (only if the button exists)
  if (wishlistBtn) {
    wishlistBtn.addEventListener("click", () => {
      let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

      const exists = wishlist.some((item) => item.title === title);
      if (!exists) {
        wishlist.push({ title, author, price, image });
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        alert(`${title} added to wishlist!`);
      } else {
        alert(`${title} is already in your wishlist.`);
      }
    });
  }
});

// Search functionality for both desktop and mobile
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const mobileSearchInput = document.getElementById("mobileSearchInput");
  const mobileSearchContainer = document.getElementById("mobile-search");
  const bookCards = document.querySelectorAll(".book-card");

  if (searchInput) {
    searchInput.addEventListener("input", () => filterBooks(searchInput.value));
  }

  if (mobileSearchInput) {
    mobileSearchInput.addEventListener("input", () =>
      filterBooks(mobileSearchInput.value)
    );
  }

  const searchToggleBtn = document.querySelector("button.lg\\:hidden");
  if (searchToggleBtn && mobileSearchContainer) {
    searchToggleBtn.addEventListener("click", () => {
      mobileSearchContainer.classList.toggle("hidden");
    });
  }

  function filterBooks(query) {
    query = query.toLowerCase();
    bookCards.forEach((card) => {
      const title = card.querySelector("h3")?.textContent.toLowerCase() || "";
      const author =
        card.querySelector("p.text-sm")?.textContent.toLowerCase() || "";

      if (title.includes(query) || author.includes(query)) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  }
});
