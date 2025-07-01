// wishlist.js – Display and Manage Wishlist from localStorage

const wishlistContainer = document.getElementById("wishlist-books");

function getWishlistFromStorage() {
  return JSON.parse(localStorage.getItem("wishlist")) || [];
}

function saveWishlistToStorage(data) {
  localStorage.setItem("wishlist", JSON.stringify(data));
}

function removeFromWishlist(bookTitle) {
  const current = getWishlistFromStorage();
  const updated = current.filter((book) => book.title !== bookTitle);
  saveWishlistToStorage(updated);
  renderWishlist();
}

function addToCart(bookTitle) {
  const wishlist = getWishlistFromStorage();
  const selectedBook = wishlist.find((book) => book.title === bookTitle);
  if (!selectedBook) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existing = cart.find((item) => item.title === bookTitle);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...selectedBook, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${selectedBook.title} added to cart!`);
}

function renderWishlist() {
  const wishlist = getWishlistFromStorage();
  wishlistContainer.innerHTML = "";

  if (wishlist.length === 0) {
    wishlistContainer.innerHTML = `<p class="text-gray-600 text-center">Your wishlist is empty.</p>`;
    return;
  }

  wishlist.forEach((book) => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-lg shadow-md p-4 text-center";
    card.innerHTML = `
      <img src="${book.image}" alt="${book.title}" class="w-full h-48 object-cover rounded mb-4">
      <h3 class="text-lg font-semibold">${book.title}</h3>
      <p class="text-sm text-gray-500">by ${book.author}</p>
      <p class="mt-2 text-purple-600 font-bold">$${book.price}</p>
      <div class="mt-4 space-y-2">
        <button data-title="${book.title}" class="add-to-cart w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded">Add to Cart</button>
        <button data-title="${book.title}" class="remove-from-wishlist w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded">Remove</button>
      </div>
    `;
    wishlistContainer.appendChild(card);
  });

  document.querySelectorAll(".remove-from-wishlist").forEach((btn) => {
    btn.addEventListener("click", () =>
      removeFromWishlist(btn.getAttribute("data-title"))
    );
  });

  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", () =>
      addToCart(btn.getAttribute("data-title"))
    );
  });
}

window.addEventListener("DOMContentLoaded", renderWishlist);
