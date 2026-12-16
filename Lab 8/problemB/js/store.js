/* =========================================================
   TechZone Gadget Store - Cart, Modal & Toast Interactivity
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const cart = [];

  const cartBadge = document.getElementById("cartBadge");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartTotalEl = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const toastEl = document.getElementById("cartToast");
  const toastBodyEl = document.getElementById("cartToastBody");

  const cartToast = toastEl ? bootstrap.Toast.getOrCreateInstance(toastEl) : null;

  // Update badge counter, modal item list, and total amount
  function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (cartBadge) {
      cartBadge.firstChild.textContent = `${totalCount} `;
    }

    if (cartTotalEl) {
      cartTotalEl.textContent = `RM ${totalPrice.toFixed(2)}`;
    }

    if (cartItemsList) {
      if (cart.length === 0) {
        cartItemsList.innerHTML = `<li class="list-group-item text-muted text-center py-3">Your cart is currently empty.</li>`;
      } else {
        cartItemsList.innerHTML = cart
          .map(
            (item) => `
            <li class="list-group-item d-flex justify-content-between align-items-center px-0">
              <div>
                <span class="fw-semibold">${item.name}</span>
                <small class="text-muted d-block">RM ${item.price.toFixed(2)} &times; ${item.qty}</small>
              </div>
              <span class="fw-bold">RM ${(item.price * item.qty).toFixed(2)}</span>
            </li>
          `
          )
          .join("");
      }
    }
  }

  // Handle "Add to Cart" button clicks
  const addButtons = document.querySelectorAll(".add-to-cart-btn");
  addButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-name");
      const price = parseFloat(btn.getAttribute("data-price"));

      const existingItem = cart.find((item) => item.name === name);
      if (existingItem) {
        existingItem.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      updateCartUI();

      // Show confirmation toast
      if (toastBodyEl && cartToast) {
        toastBodyEl.textContent = `${name} added to your cart!`;
        cartToast.show();
      }
    });
  });

  // Clear cart items
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.length = 0;
      updateCartUI();
    });
  }

  // Checkout button feedback
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (cart.length === 0) {
        if (toastBodyEl && cartToast) {
          toastBodyEl.textContent = "Your cart is empty. Add a gadget first!";
          cartToast.show();
        }
        return;
      }

      cart.length = 0;
      updateCartUI();

      const modalInstance = bootstrap.Modal.getInstance(document.getElementById("cartModal"));
      if (modalInstance) {
        modalInstance.hide();
      }

      if (toastBodyEl && cartToast) {
        toastBodyEl.textContent = "Order placed! Thank you for shopping at TechZone.";
        cartToast.show();
      }
    });
  }

  // Active navigation link highlight on click & mobile menu auto-close
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapseEl = document.getElementById("menu");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");

      if (navbarCollapseEl && navbarCollapseEl.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapseEl);
        bsCollapse.hide();
      }
    });
  });

  // Contact form submission alert
  const contactForm = document.getElementById("contactForm");
  const contactAlert = document.getElementById("contactAlert");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (contactAlert) {
        contactAlert.classList.remove("d-none");
      }
      contactForm.reset();
    });
  }
});