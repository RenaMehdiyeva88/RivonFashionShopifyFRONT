// Shopping Cart System
class ShoppingCart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem("cart")) || [];
    this.updateCartCount();
  }

  addItem(product) {
    const existingItem = this.items.find((item) => item.name === product.name);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({
        ...product,
        quantity: 1,
        id: Date.now(),
      });
    }

    this.save();
    this.updateCartCount();
    this.showNotification("Added to cart!");
  }

  removeItem(itemId) {
    this.items = this.items.filter((item) => item.id !== itemId);
    this.save();
    this.updateCartCount();
    this.displayCart();
  }

  updateQuantity(itemId, quantity) {
    const item = this.items.find((item) => item.id === itemId);
    if (item) {
      item.quantity = Math.max(0, quantity);
      if (item.quantity === 0) {
        this.removeItem(itemId);
      } else {
        this.save();
        this.displayCart();
      }
    }
  }

  getTotalPrice() {
    return this.items
      .reduce((total, item) => {
        const price = parseFloat(item.price.replace("$", ""));
        return total + price * item.quantity;
      }, 0)
      .toFixed(2);
  }

  save() {
    localStorage.setItem("cart", JSON.stringify(this.items));
  }

  updateCartCount() {
    const cartCountElement = document.querySelector(".cart-count");
    const totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCountElement) {
      cartCountElement.textContent = totalItems;
    }
  }

  displayCart() {
    const cartItemsContainer = document.getElementById("cartItems");
    const cartTotalElement = document.getElementById("cartTotal");

    if (this.items.length === 0) {
      cartItemsContainer.innerHTML = "<p>Your cart is empty</p>";
      cartTotalElement.textContent = "0.00";
      return;
    }

    let cartHTML = '<div class="cart-items-list">';
    this.items.forEach((item) => {
      const price = parseFloat(item.price.replace("$", ""));
      const itemTotal = (price * item.quantity).toFixed(2);

      cartHTML += `
                <div class="cart-item" data-id="${item.id}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>${item.price}</p>
                    </div>
                    <div class="cart-item-controls">
                        <button class="qty-btn minus-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <input type="number" class="qty-input" value="${item.quantity}" 
                               onchange="cart.updateQuantity(${item.id}, this.value)">
                        <button class="qty-btn plus-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                    <div class="cart-item-total">
                        <p>$${itemTotal}</p>
                        <button class="remove-btn" onclick="cart.removeItem(${item.id})">✕</button>
                    </div>
                </div>
            `;
    });
    cartHTML += "</div>";

    cartItemsContainer.innerHTML = cartHTML;
    cartTotalElement.textContent = this.getTotalPrice();
  }

  showNotification(message) {
    const notification = document.createElement("div");
    notification.className = "notification";
    notification.textContent = message;
    notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4caf50;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 4px;
            z-index: 3000;
            animation: slideIn 0.3s ease;
        `;

    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
  }
}

// Initialize Cart
const cart = new ShoppingCart();

// Add to Cart Functionality
document.addEventListener("DOMContentLoaded", function () {
  // Add to cart buttons
  const addToCartButtons = document.querySelectorAll(
    ".product-card .btn-outline",
  );

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();

      const productCard = this.closest(".product-card");
      const productName =
        productCard.querySelector(".product-info h3").textContent;
      const productPrice = productCard.querySelector(".price").textContent;

      const product = {
        name: productName,
        price: productPrice,
      };

      cart.addItem(product);
    });
  });

  // Cart button toggle
  const cartBtn =
    document.querySelector(".cart-btn") ||
    document.getElementById("cartBtnMain");
  const cartModal = document.getElementById("cartModal");
  const closeBtn = document.querySelector(".close");

  if (cartBtn) {
    cartBtn.addEventListener("click", function (e) {
      e.preventDefault();
      // If we're on checkout page, cart is already shown
      if (!window.location.pathname.includes("checkout") && cartModal) {
        cartModal.style.display = "block";
        cart.displayCart();
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      cartModal.style.display = "none";
    });
  }

  // Close modal when clicking outside
  window.addEventListener("click", function (event) {
    if (event.target === cartModal) {
      cartModal.style.display = "none";
    }
  });

  // Newsletter form
  const newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = this.querySelector('input[type="email"]').value;
      handleNewsletterSignup(email);
    });
  }

  // Mobile Menu Toggle
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");

  if (hamburger) {
    hamburger.addEventListener("click", function () {
      navMenu.style.display =
        navMenu.style.display === "flex" ? "none" : "flex";
    });
  }

  // Search functionality
  const searchBtn = document.querySelector(".search-btn");
  if (searchBtn) {
    searchBtn.addEventListener("click", function () {
      handleSearch();
    });
  }

  // Smooth scroll for navigation links
  const navLinks = document.querySelectorAll(".nav-menu a");
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Add animation styles to page
  const style = document.createElement("style");
  style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        .cart-items-list {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }

        .cart-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem;
            border: 1px solid #ddd;
            border-radius: 4px;
            gap: 1rem;
        }

        .cart-item-info {
            flex: 1;
        }

        .cart-item-info h4 {
            margin-bottom: 0.25rem;
            font-size: 0.95rem;
        }

        .cart-item-controls {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        .qty-btn {
            width: 30px;
            height: 30px;
            border: 1px solid #ddd;
            background: #f5f5f5;
            cursor: pointer;
            border-radius: 3px;
            transition: all 0.2s;
        }

        .qty-btn:hover {
            background: #000;
            color: white;
        }

        .qty-input {
            width: 50px;
            padding: 0.25rem;
            text-align: center;
            border: 1px solid #ddd;
            border-radius: 3px;
        }

        .cart-item-total {
            display: flex;
            align-items: center;
            gap: 1rem;
        }

        .cart-item-total p {
            font-weight: 600;
            min-width: 60px;
            text-align: right;
        }

        .remove-btn {
            background: #ff6b6b;
            color: white;
            border: none;
            width: 25px;
            height: 25px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.2s;
        }

        .remove-btn:hover {
            background: #c92a2a;
        }
    `;
  document.head.appendChild(style);
});

// Newsletter signup handler
function handleNewsletterSignup(email) {
  // Simulate API call
  console.log("Newsletter signup:", email);

  const form = document.getElementById("newsletterForm");
  const input = form.querySelector("input");

  // Show success message
  const successMsg = document.createElement("p");
  successMsg.textContent = "✓ Thanks for subscribing!";
  successMsg.style.cssText = `
        color: #4caf50;
        margin-top: 1rem;
        font-weight: 600;
    `;

  form.appendChild(successMsg);
  input.value = "";

  setTimeout(() => {
    successMsg.remove();
  }, 3000);
}

// Search handler
function handleSearch() {
  const searchTerm = prompt("What are you looking for?");

  if (searchTerm) {
    console.log("Searching for:", searchTerm);
    alert(
      `Searching for: "${searchTerm}"\n\nIn a real application, this would filter products.`,
    );
  }
}

// Product filter functionality
function filterProducts(category) {
  const products = document.querySelectorAll(".product-card");

  products.forEach((product) => {
    if (category === "all") {
      product.style.display = "block";
    } else {
      // Filter logic would go here
      product.style.display = "block";
    }
  });
}

// Price range filter
function filterByPrice(minPrice, maxPrice) {
  const products = document.querySelectorAll(".product-card");

  products.forEach((product) => {
    const priceText = product.querySelector(".price").textContent;
    const price = parseFloat(priceText.replace("$", ""));

    if (price >= minPrice && price <= maxPrice) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}

// Sort products
function sortProducts(sortBy) {
  const productsGrid = document.querySelector(".products-grid");
  const products = Array.from(document.querySelectorAll(".product-card"));

  products.sort((a, b) => {
    const priceA = parseFloat(
      a.querySelector(".price").textContent.replace("$", ""),
    );
    const priceB = parseFloat(
      b.querySelector(".price").textContent.replace("$", ""),
    );

    if (sortBy === "price-low") {
      return priceA - priceB;
    } else if (sortBy === "price-high") {
      return priceB - priceA;
    } else if (sortBy === "name") {
      const nameA = a.querySelector("h3").textContent;
      const nameB = b.querySelector("h3").textContent;
      return nameA.localeCompare(nameB);
    }
  });

  productsGrid.innerHTML = "";
  products.forEach((product) => productsGrid.appendChild(product));
}

// Wishlist functionality
class Wishlist {
  constructor() {
    this.items = JSON.parse(localStorage.getItem("wishlist")) || [];
  }

  addItem(product) {
    if (!this.items.find((item) => item.name === product.name)) {
      this.items.push(product);
      this.save();
      return true;
    }
    return false;
  }

  removeItem(productName) {
    this.items = this.items.filter((item) => item.name !== productName);
    this.save();
  }

  save() {
    localStorage.setItem("wishlist", JSON.stringify(this.items));
  }

  getItems() {
    return this.items;
  }
}

const wishlist = new Wishlist();

// Add wishlist functionality to product cards (if needed)
function toggleWishlist(productName) {
  const product = { name: productName };

  if (wishlist.addItem(product)) {
    console.log("Added to wishlist:", productName);
  } else {
    wishlist.removeItem(productName);
    console.log("Removed from wishlist:", productName);
  }
}

// Page load animations
window.addEventListener("load", function () {
  // Fade in products on load
  const productCards = document.querySelectorAll(".product-card");
  productCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.animation = `fadeIn 0.5s ease ${index * 0.1}s forwards`;
  });

  // Add fade-in animation
  const style = document.createElement("style");
  style.textContent = `
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
  document.head.appendChild(style);
});

// Scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "fadeIn 0.5s ease forwards";
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe sections for scroll animation
document.addEventListener("DOMContentLoaded", function () {
  const sections = document.querySelectorAll("section");
  sections.forEach((section) => {
    section.style.opacity = "0";
    observer.observe(section);
  });
});

// Checkout handler
function checkout() {
  if (cart.items.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const total = cart.getTotalPrice();
  alert(
    `Proceeding to checkout...\nTotal: $${total}\n\nThis would redirect to payment gateway in a real application.`,
  );
}

// Product quick view
function quickView(productName) {
  const product = document.querySelector(`h3:contains("${productName}")`);
  if (product) {
    const modal = document.createElement("div");
    modal.className = "modal";
    modal.innerHTML = `
            <div class="modal-content">
                <span class="close" onclick="this.parentElement.parentElement.style.display='none'">&times;</span>
                <h2>${productName}</h2>
                <p>Product details would go here...</p>
                <button class="btn btn-primary" onclick="document.querySelector('.cart-btn').click()">Add to Cart</button>
            </div>
        `;
    document.body.appendChild(modal);
    modal.style.display = "block";
  }
}

// Initialize everything
console.log("E-commerce site initialized successfully!");
console.log("Cart items:", cart.items.length);
console.log("Wishlist items:", wishlist.getItems().length);