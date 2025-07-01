// Example values from your logic (replace with actual values from your app state)
const borrowedBooks = 2;
const purchasedBooks = 3;
const totalPrice = 42.5;

// Populate summary section
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("borrowedCount").textContent = borrowedBooks;
  document.getElementById("purchasedCount").textContent = purchasedBooks;
  document.getElementById("totalAmount").textContent = `$${totalPrice.toFixed(
    2
  )}`;
});
