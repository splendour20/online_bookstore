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

// ✅ Newsletter form logic
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("recommendationNewsletterForm");
  const emailInput = document.getElementById("recommendationNewsletterEmail");

  if (!form || !emailInput) {
    console.warn("Recommendation newsletter form not found.");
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
        source: "recommendationPage",
      });
      alert("Thanks for subscribing!");
      emailInput.value = "";
    } catch (error) {
      console.error("Error subscribing:", error);
      alert("Something went wrong. Please try again.");
    }
  });
});

// Genre filtering logic
document.querySelectorAll("[data-genre-btn]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const selectedGenre = btn.dataset.genreBtn;

    // Update button styles
    document.querySelectorAll("[data-genre-btn]").forEach((b) => {
      b.classList.remove("bg-purple-600", "text-white");
      b.classList.add("bg-gray-200", "text-gray-700");
    });
    btn.classList.remove("bg-gray-200", "text-gray-700");
    btn.classList.add("bg-purple-600", "text-white");

    // Filter books
    document.querySelectorAll(".book-card").forEach((card) => {
      if (selectedGenre === "all" || card.dataset.genre === selectedGenre) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// Add to Cart and Borrow/Return Logic
document.addEventListener("click", (e) => {
  const target = e.target;
  const card = target.closest(".book-card");
  if (!card) return;

  const title = card.querySelector("h3").textContent;
  const author = card.querySelector("p").textContent.replace("by ", "");
  const price = card.querySelector(".font-bold").textContent.replace("$", "");
  const id = title.replace(/\s+/g, "-").toLowerCase();
  const book = { id, title, author, price: parseFloat(price) };

  // Add to Cart
  if (target.textContent.includes("Add to Cart")) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const exists = cart.find((b) => b.id === book.id);
    if (exists) {
      exists.quantity += 1;
    } else {
      cart.push({ ...book, quantity: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${book.title} added to cart!`);
  }

  // Borrow Book
  if (target.classList.contains("borrow-btn")) {
    const userId = "guest"; // Replace this with actual user UID when integrating auth
    const borrowedKey = `borrowed_${userId}`;
    const borrowed = JSON.parse(localStorage.getItem(borrowedKey)) || [];
    if (!borrowed.find((b) => b.id === book.id)) {
      borrowed.push(book);
      localStorage.setItem(borrowedKey, JSON.stringify(borrowed));
      alert(`${book.title} borrowed!`);
      target.classList.add("hidden");
      card.querySelector(".return-btn").classList.remove("hidden");
    }
  }

  // Return Book
  if (target.classList.contains("return-btn")) {
    const userId = "guest"; // Replace this with actual user UID
    const borrowedKey = `borrowed_${userId}`;
    let borrowed = JSON.parse(localStorage.getItem(borrowedKey)) || [];
    borrowed = borrowed.filter((b) => b.id !== book.id);
    localStorage.setItem(borrowedKey, JSON.stringify(borrowed));
    alert(`${book.title} returned!`);
    target.classList.add("hidden");
    card.querySelector(".borrow-btn").classList.remove("hidden");
  }
});
