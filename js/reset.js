// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCN8LepeCQKVknxPlA00KYBKklJyv3-aww",
  authDomain: "booknest-website.firebaseapp.com",
  projectId: "booknest-website",
  storageBucket: "booknest-website.appspot.com", // ✅ Fixed bucket URL
  messagingSenderId: "596408003879",
  appId: "1:596408003879:web:52d3c6a6206c10b669cd02",
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// Wait until DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  const resetForm = document.getElementById("reset-form");

  resetForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = resetForm.email.value.trim(); // 🧼 Trim whitespace

    if (!email) {
      alert("Please enter your email address.");
      return;
    }

    auth
      .sendPasswordResetEmail(email)
      .then(() => {
        // ✅ Success redirect
        window.location.href = "reset-success.html";
      })
      .catch((error) => {
        console.error("Password reset error:", error);
        alert("Error: " + error.message);
      });
  });
});
