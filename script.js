document.addEventListener("DOMContentLoaded", () => {
  const productList = document.getElementById("product-list");
  const loader = document.getElementById("loader");
  const contactForm = document.getElementById("contactForm");

  const createProductCard = (product) => {
    const col = document.createElement("div");
    col.className = "col-sm-6 col-md-4 col-lg-3";
    const { rate, count } = product.rating;
    const priceInInr = Math.round(product.price * 90);

    col.innerHTML = `
      <div class="card product-card shadow-sm h-100 position-relative">
          <div class="position-absolute top-0 start-0 p-2 z-1">
              <span class="badge bg-dark text-uppercase small">${product.category}</span>
          </div>
          <img src="${product.image}" class="card-img-top" alt="${product.title}">
          <div class="card-body d-flex flex-column">
              <h5 class="card-title text-truncate" title="${product.title}">${product.title}</h5>
              <div class="d-flex align-items-center mb-2">
                  <i class="bi bi-star-fill text-warning me-1"></i>
                  <span class="fw-bold me-1">${rate}</span>
                  <span class="text-muted small">(${count} reviews)</span>
              </div>
              <div class="description-box mb-3 text-muted small">
                  ${product.description}
              </div>
              <div class="mt-auto">
                  <div class="d-flex justify-content-between align-items-center mb-3">
                      <span class="price-tag fs-4"> ₹ ${priceInInr}</span>
                  </div>
                  <div class="btn btn-primary w-100 buy-btn custom-btn" 
                     data-id="${product.id}" 
                     data-title="${product.title}" 
                     data-price="${priceInInr}">
                     <i class="bi bi-cart-plus me-2"></i> Buy Now
                  </div>
              </div>
          </div>
      </div>
    `;
    return col;
  };

  const loadProducts = async () => {
    if (!productList) return;

    try {
      const res = await fetch("https://fakestoreapi.com/products");
      const products = await res.json();
      loader.style.display = "none";

      products.forEach((product) => {
        productList.appendChild(createProductCard(product));
      });
    } catch (err) {
      console.error("Error fetching data:", err);
      loader.innerHTML =
        "<p class='text-danger'>Failed to load products. Please try again later.</p>";
    }
  };

  const handleContact = (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value;
    const email = document.getElementById("contact-email").value;
    const message = document.getElementById("contact-message").value;

    if (!email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }
    if (message.length < 10) {
      alert("Message must be at least 10 characters long.");
      return;
    }

    console.log(`Message from ${name}: ${message}`);
    alert(`Thank you for contacting us, ${name}!`);
    contactForm.reset();
  };

  loadProducts();
  if (contactForm) contactForm.addEventListener("submit", handleContact);
});
