const products = [
  { id: 1, name: "Mathematics Textbook", price: 3000 },
  { id: 2, name: "Science App Subscription", price: 5000 },
  { id: 3, name: "Notebook Pack", price: 1200 },
  { id: 4, name: "Pen & Pencil Set", price: 800 },
  { id: 5, name: "School Bag", price: 4500 },
];

const productList = document.getElementById("product-list");

function loadProducts() {
  productList.innerHTML = ""; 

  products.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <h3>${product.name}</h3>
      <p>₦${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(card);
  });
}

let cart = [];

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  cart.push(product);
  renderCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

function renderCart() {
  const cartItems = document.getElementById("cart-items");
  const total = document.getElementById("total");
  cartItems.innerHTML = "";

  let sum = 0;
  cart.forEach((item, index) => {
    sum += item.price;
    const itemDiv = document.createElement("div");
    itemDiv.classList.add("cart-item");
    itemDiv.innerHTML = `
      <p>${item.name} - ₦${item.price}</p>
      <button onclick="removeFromCart(${index})">Remove</button>
    `;
    cartItems.appendChild(itemDiv);
  });

  total.textContent = sum;
}

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    formMessage.textContent = "Sending...";
    setTimeout(() => {
      formMessage.textContent = "Message sent! We'll get back to you shortly.";
    }, 2000);
  });
}

window.addEventListener("DOMContentLoaded", loadProducts);