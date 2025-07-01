// cart.js – Enhanced Cart Page Functionality

const cartContainer = document.getElementById("cart-items");
const cartSummary =
  document.getElementById("cart-summary") || document.createElement("div");
const emptyMessage = document.getElementById("empty-cart-message");

function getCartFromStorage() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCartToStorage(data) {
  localStorage.setItem("cart", JSON.stringify(data));
}

function updateCartQuantity(title, delta) {
  const cart = getCartFromStorage();
  const book = cart.find((b) => b.title === title);

  if (!book) return;

  book.quantity += delta;
  if (book.quantity <= 0) {
    const filtered = cart.filter((b) => b.title !== title);
    saveCartToStorage(filtered);
  } else {
    saveCartToStorage(cart);
  }
  renderCart();
}

function removeFromCart(title) {
  const cart = getCartFromStorage().filter((b) => b.title !== title);
  saveCartToStorage(cart);
  renderCart();
}

function renderCart() {
  const cart = getCartFromStorage();
  cartContainer.innerHTML = "";
  if (cartSummary) cartSummary.innerHTML = "";
  if (emptyMessage) emptyMessage.classList.add("hidden");

  if (cart.length === 0) {
    cartContainer.innerHTML = `<p class="text-center text-gray-600 col-span-full">Your cart is empty.</p>`;
    if (emptyMessage) emptyMessage.classList.remove("hidden");
    return;
  }

  let total = 0;
  cart.forEach((book) => {
    const bookTotal = book.price * book.quantity;
    total += bookTotal;

    const card = document.createElement("div");
    card.className = "flex items-center justify-between border-b py-4";
    card.innerHTML = `
      <div class="flex items-center gap-4">
        <img src="${book.image}" alt="${book.title}" class="w-20 h-28 object-cover rounded" />
        <div>
          <h4 class="text-lg font-semibold">${book.title}</h4>
          <p class="text-sm text-gray-500">by ${book.author}</p>
          <p class="text-purple-600 font-bold">$${book.price} x ${book.quantity}</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <button class="text-purple-600 font-bold px-2 py-1" onclick="updateCartQuantity('${book.title}', -1)">−</button>
        <span class="px-2">${book.quantity}</span>
        <button class="text-purple-600 font-bold px-2 py-1" onclick="updateCartQuantity('${book.title}', 1)">+</button>
        <button class="text-red-500 text-sm underline ml-4" onclick="removeFromCart('${book.title}')">Remove</button>
      </div>
    `;
    cartContainer.appendChild(card);
  });

  // Update Total in Summary
  if (cartSummary) {
    const totalHTML = `
      <div class="text-right">
        <p class="text-lg font-semibold">Total: <span class="cart-summary-total">$${total.toFixed(
          2
        )}</span></p>
        <button class="mt-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded checkout-btn">
          Proceed to Checkout
        </button>
      </div>
    `;
    cartSummary.innerHTML = totalHTML;
  }
}

function handleCheckout() {
  const cart = getCartFromStorage();
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("Thank you! Your order has been placed.");
  localStorage.removeItem("cart");
  window.location.href = "/thank-you.html";
}

window.addEventListener("DOMContentLoaded", renderCart);

document.addEventListener("click", function (e) {
  if (e.target && e.target.classList.contains("checkout-btn")) {
    handleCheckout();
  }
});
