// checkout.js – Handles Checkout Logic

function getCartFromStorage() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function renderOrderSummary() {
  const cart = getCartFromStorage();
  const summaryContainer = document.getElementById("order-summary");
  const totalElement = document.getElementById("checkout-total");

  let total = 0;
  summaryContainer.innerHTML = "";

  if (cart.length === 0) {
    summaryContainer.innerHTML = `<p>Your cart is empty.</p>`;
    totalElement.textContent = "$0.00";
    return;
  }

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const itemHTML = `
      <div class="flex justify-between">
        <span>${item.title} (x${item.quantity})</span>
        <span class="font-semibold">$${itemTotal.toFixed(2)}</span>
      </div>
    `;
    summaryContainer.innerHTML += itemHTML;
  });

  totalElement.textContent = `$${total.toFixed(2)}`;
}

function handlePlaceOrder() {
  const cart = getCartFromStorage();
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("✅ Thank you! Your order has been placed.");
  localStorage.removeItem("cart");
  window.location.href = "/thank-you.html";
}

// Run on page load
document.addEventListener("DOMContentLoaded", () => {
  renderOrderSummary();

  const placeOrderBtn = document.getElementById("place-order");
  if (placeOrderBtn) {
    placeOrderBtn.addEventListener("click", handlePlaceOrder);
  }
});
