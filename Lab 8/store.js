// Store the products added to the shopping cart.
const cart = [];

// Update the cart badge, item list and total in the cart modal.
function updateCartDisplay() {
  document.getElementById("cartCount").textContent = cart.length;

  const cartItems = document.getElementById("cartItems");
  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "list-group-item text-muted";
    emptyItem.textContent = "Your cart is empty.";
    cartItems.appendChild(emptyItem);
  } else {
    cart.forEach((item) => {
      const listItem = document.createElement("li");
      listItem.className = "list-group-item d-flex justify-content-between";
      listItem.textContent = item.name;

      const price = document.createElement("span");
      price.textContent = `RM ${item.price.toFixed(2)}`;
      listItem.appendChild(price);
      cartItems.appendChild(listItem);
    });
  }

  document.getElementById("cartTotal").textContent = `RM ${cartTotal.toFixed(2)}`;
}

// Add the selected product to the cart and show a Bootstrap toast.
document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    const productName = button.dataset.name;
    const productPrice = Number(button.dataset.price);

    cart.push({ name: productName, price: productPrice });
    updateCartDisplay();

    document.getElementById("toastMessage").textContent =
      `${productName} has been added to your cart.`;

    bootstrap.Toast.getOrCreateInstance(document.getElementById("cartToast")).show();
  });
});

// Display the correct cart information whenever the modal is opened.
document.getElementById("cartModal").addEventListener("show.bs.modal", updateCartDisplay);
