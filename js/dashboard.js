// dashboard.js – Manage user dashboard

import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";

// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyCN8LepeCQKVknxPlA00KYBKklJyv3-aww",
  authDomain: "booknest-website.firebaseapp.com",
  projectId: "booknest-website",
  storageBucket: "booknest-website.appspot.com",
  messagingSenderId: "596408003879",
  appId: "1:596408003879:web:52d3c6a6206c10b669cd02",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Logout function
window.logout = function () {
  signOut(auth)
    .then(() => {
      localStorage.clear();
      window.location.href = "/login.html";
    })
    .catch((error) => {
      alert("Logout failed: " + error.message);
    });
};

// Track auth state
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "/login.html";
    return;
  }

  const userEmail = user.email;
  document.getElementById("welcomeUser").textContent = `Hi, ${userEmail}`;
  document.getElementById("userEmail").textContent = userEmail;

  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  document.querySelector(".wishlist-count").textContent = wishlist.length;
  document.querySelector(".cart-count").textContent = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const bookList = document.getElementById("borrowedBooksList");
  bookList.innerHTML =
    "<li class='text-center text-gray-400'>Loading wishlist...</li>";

  setTimeout(() => {
    const fragment = document.createDocumentFragment();

    if (wishlist.length > 0) {
      wishlist.forEach((book) => {
        const li = document.createElement("li");
        li.className =
          "bg-gray-100 p-4 rounded-lg flex items-center justify-between";
        li.innerHTML = `
          <div>
            <strong>${book.title}</strong> by ${book.author}
          </div>
          <button class="buy-btn bg-purple-600 hover:bg-purple-700 text-white px-4 py-1 rounded" data-id="${book.id}">Buy</button>
        `;
        fragment.appendChild(li);
      });
    } else {
      const emptyMsg = document.createElement("li");
      emptyMsg.className = "text-center text-gray-500";
      emptyMsg.textContent = "Your wishlist is empty.";
      fragment.appendChild(emptyMsg);
    }

    bookList.innerHTML = "";
    bookList.appendChild(fragment);
  }, 100); // short delay to ensure paint cycle
});

// Buy button handler
function addToCartFromDashboard(bookId) {
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const selected = wishlist.find((book) => book.id === bookId);
  if (!selected) return;

  const exists = cart.find((item) => item.id === bookId);
  if (exists) {
    exists.quantity += 1;
  } else {
    cart.push({ ...selected, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${selected.title} added to cart!`);
  window.location.href = "/cart.html";
}

document.addEventListener("click", (e) => {
  if (e.target && e.target.matches(".buy-btn")) {
    const bookId = e.target.getAttribute("data-id");
    addToCartFromDashboard(bookId);
  }
});
