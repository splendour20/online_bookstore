const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

menuToggle.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});
document.addEventListener("DOMContentLoaded", function () {
  const swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
    },
  });
});

// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCN8LepeCQKVknxPlA00KYBKklJyv3-aww",
  authDomain: "booknest-website.firebaseapp.com",
  projectId: "booknest-website",
  storageBucket: "booknest-website.firebasestorage.app",
  messagingSenderId: "596408003879",
  appId: "1:596408003879:web:52d3c6a6206c10b669cd02",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Subscribe Form Logic
document
  .getElementById("newsletterForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault();
    const email = document.getElementById("newsletterEmail").value.trim();
    if (!email) return alert("Please enter a valid email.");

    try {
      await addDoc(collection(db, "subscribers"), {
        email,
        subscribedAt: new Date(),
      });
      alert("Thanks for subscribing!");
      document.getElementById("newsletterEmail").value = "";
    } catch (err) {
      console.error("Error saving subscription:", err);
      alert("Something went wrong. Try again later.");
    }
  });

// Add to Cart Logic
// This script handles adding books to the cart from the book listing page

document.addEventListener("DOMContentLoaded", () => {
  const cartButtons = document.querySelectorAll(".add-to-cart");

  cartButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const book = {
        id: this.dataset.id,
        title: this.dataset.title,
        price: parseFloat(this.dataset.price),
        image: this.dataset.image,
        quantity: 1,
      };

      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      const existingItem = cart.find((item) => item.id === book.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push(book);
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      alert(`${book.title} added to cart!`);
    });
  });
});
