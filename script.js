let products = [];
let cart = [];

const showProduct = document.getElementById("show-product");
const cartItem = document.getElementById("cart-item");
const cartCount = document.getElementById("cart-count");
const searchInput = document.getElementById("input-search");

// ================= FETCH PRODUCTS =================
fetch('https://fakestoreapi.com/products')
  .then(res => res.json())
  .then(data => {
    products = data;
    displayProducts(products);
  })
  .catch(err => console.error("Error fetching products:", err));

// ================= DISPLAY PRODUCTS =================
function displayProducts(data) {
  showProduct.innerHTML = "";

  data.forEach(product => {
    showProduct.innerHTML += `
      <div class="col-12 col-sm-6 col-md-4 col-lg-3">
        <div class="card h-100 shadow-sm">
          <img src="${product.image}" class="card-img-top p-3" style="height:200px;object-fit:contain;">
          <div class="card-body text-center">
            <h5>${product.title}</h5>
            <p class="fw-bold text-warning">$${product.price}</p>
            <button onclick="addToCart(${product.id})" class="btn btn-dark w-100">
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    `;
  });
}


// ================= SEARCH =================
searchInput.addEventListener("keyup", () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(keyword)
  );
  displayProducts(filtered);
});


// ================= ADD TO CART =================
function addToCart(id) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({...product, quantity: 1 });
  }

  updateCart();

  Swal.fire({
  icon: "success",
  title: "Added to cart ☕",
  confirmButtonText: "OK"
});
// Swal.fire({
//   icon: "success",
//   title: "Added to cart ☕",
//   confirmButtonText: "OK",
//   confirmButtonColor: "#ffbb33", // Your E-Coffee gold color
//   background: "#2b2b2b",         // Dark modal background
//   color: "#fff",                 // Text color
// });
}


// ================= UPDATE CART =================
function updateCart() {
  cartItem.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    cartItem.innerHTML += `
      <div class="border-bottom pb-3 mb-3">
        <div class="d-flex justify-content-between">
          <h6>${item.title}</h6>
          <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
        </div>

        <div class="d-flex align-items-center gap-2 mt-2">
          <button onclick="changeQty(${index}, -1)" class="btn btn-sm btn-outline-dark">-</button>
          <span>${item.quantity}</span>
          <button onclick="changeQty(${index}, 1)" class="btn btn-sm btn-outline-dark">+</button>
          <button onclick="removeItem(${index})" class="btn btn-sm btn-danger ms-auto">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </div>
    `;
  });

  cartItem.innerHTML += `
    <div class="border-top pt-3">
      <h5>Total: $${total.toFixed(2)}</h5>
      <button onclick="checkout()" class="btn btn-success w-100 mt-2">
        Checkout
      </button>
    </div>
  `;

  cartCount.textContent = cart.length;
}


// ================= CHANGE QTY =================
function changeQty(index, change) {
  cart[index].quantity += change;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  updateCart();
}


// ================= REMOVE ITEM =================
function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}


// ================= CHECKOUT =================
function checkout() {
  if (cart.length === 0) {
    Swal.fire("Cart is empty!");
    return;
  }

  Swal.fire({
    icon: "success",
    title: "Order Successful ☕",
    text: "Your items are on the way!"
  });

  cart = [];
  updateCart();
}

