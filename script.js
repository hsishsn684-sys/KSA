const btn = document.getElementById("btn");
const accounts = document.getElementById("accounts");

btn.addEventListener("click", () => {
  accounts.classList.toggle("hidden");
});