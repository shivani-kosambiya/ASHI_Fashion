/* ===== AUTO-HEAL BROKEN SESSION ===== */
if (!localStorage.getItem('userName') && localStorage.getItem('isLoggedIn') === 'true') {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("token");
  localStorage.removeItem("cart");
  localStorage.removeItem("favorites");
  localStorage.removeItem("wishlistData");
  location.reload();
}

/* ===== SCROLL REVEAL ENGINE ===== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ===== ANIMATED COUNTER ===== */
function animateCounter() {
  const counterEl = document.getElementById('counter');
  if (!counterEl) return;

  const target = 10000;
  const duration = 2500;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    counterEl.textContent = current.toLocaleString('en-IN');

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  const trustSection = document.querySelector('.trust-section');
  if (trustSection) {
    const counterObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        requestAnimationFrame(update);
        counterObserver.disconnect();
      }
    }, { threshold: 0.3 });
    counterObserver.observe(trustSection);
  }
}

/* ===== HEADER SHADOW ON SCROLL ===== */
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  if (!header) return;
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

/* ===== BACK TO TOP BUTTON ===== */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ===== SEARCH BAR ===== */
document.addEventListener("DOMContentLoaded", function () {
  const searchBox = document.querySelector(".search-box");
  const searchIcon = document.getElementById("searchIcon");
  const searchInput = document.getElementById("searchInput");

  if (searchIcon && searchBox && searchInput) {
    searchIcon.addEventListener("click", function () {
      searchBox.classList.toggle("open");
      if (searchBox.classList.contains("open")) {
        searchInput.focus();
      }
    });

    window.addEventListener("scroll", function () {
      if (window.scrollY > 50) {
        searchBox.classList.remove("open");
      }
    });

    document.addEventListener("click", function (e) {
      if (!searchBox.contains(e.target)) {
        searchBox.classList.remove("open");
      }
    });
  }
});

/* ===== LIKE BUTTON (WISHLIST) ===== */
document.addEventListener("DOMContentLoaded", function () {
  const hearts = document.querySelectorAll(".heart-icon");
  let wishlistData = JSON.parse(localStorage.getItem("wishlistData")) || [];
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  function updateWishlistCount() {
    const data = JSON.parse(localStorage.getItem("wishlistData")) || [];
    const countSpan = document.getElementById("wishlistCount");
    if (countSpan) {
      countSpan.textContent = data.length;
    }
  }


  // If not logged in, clear wishlist data to prevent ghost items
  if (localStorage.getItem('isLoggedIn') !== 'true') {
    localStorage.removeItem("favorites");
    localStorage.removeItem("wishlistData");
    favorites = [];
    wishlistData = [];
  } else {
    // Sync lists to ensure they match (Self-Correction)
    favorites = wishlistData.map(item => item.id);
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }

  updateWishlistCount();

  hearts.forEach(heart => {

    const id = heart.getAttribute("data-id");

    if (favorites.includes(id)) {
      heart.classList.add("active");
    }

    heart.addEventListener("click", function (e) {
      e.stopPropagation();

      if (localStorage.getItem('isLoggedIn') !== 'true') {
        alert('Please login to add items to your wishlist.');
        const isProductPage = window.location.pathname.includes('/PRODUCT/');
        window.location.href = isProductPage ? '../../LOGIN/index.html' : '../LOGIN/index.html';
        return;
      }

      heart.classList.toggle("active");

      const card = heart.closest('.men-product-card') || heart.closest('.wedding-card');
      const rawLink = card.getAttribute('onclick') ? card.getAttribute('onclick').match(/'([^']+)'/)[1] : '#';
      const visualPrice = card.querySelector('.card-price')?.innerText.split(' ')[0] || ('₹' + card.dataset.price);
      const productData = {
        id: id,
        name: card.dataset.name || card.querySelector('h4')?.innerText || 'Men\'s Exclusive',
        price: visualPrice,
        img: card.querySelector('img')?.src,
        link: '../MEN/' + rawLink
      };



      let wishlistData = JSON.parse(localStorage.getItem("wishlistData")) || [];

      if (heart.classList.contains("active")) {
        if (!favorites.includes(id)) {
          favorites.push(id);
          wishlistData.push(productData);
        }
        showToast("Added to wishlist ♥");
      } else {
        favorites = favorites.filter(item => item !== id);
        wishlistData = wishlistData.filter(item => item.id !== id);
        showToast("Removed from wishlist");
      }

      localStorage.setItem("favorites", JSON.stringify(favorites));
      localStorage.setItem("wishlistData", JSON.stringify(wishlistData));
      updateWishlistCount();
    });

  });
});

/* ===== TOAST NOTIFICATION ===== */
function showToast(message) {
  const existing = document.querySelector('.toast-notification');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 90px;
    right: 30px;
    background: rgba(26,26,26,0.9);
    color: white;
    padding: 12px 24px;
    border-radius: 8px;
    font-size: 13px;
    letter-spacing: 0.5px;
    z-index: 9999;
    backdrop-filter: blur(10px);
    animation: toastIn 0.4s cubic-bezier(0.34,1.56,0.64,1);
    font-family: 'DM Sans', sans-serif;
    box-shadow: 0 8px 30px rgba(0,0,0,0.15);
  `;
  document.body.appendChild(toast);

  if (!document.getElementById('toast-styles')) {
    const style = document.createElement('style');
    style.id = 'toast-styles';
    style.textContent = `
      @keyframes toastIn { from { opacity:0; transform:translateY(20px) scale(0.9); } to { opacity:1; transform:translateY(0) scale(1); } }
      @keyframes toastOut { from { opacity:1; transform:translateY(0); } to { opacity:0; transform:translateY(-10px); } }
    `;
    document.head.appendChild(style);
  }

  setTimeout(() => {
    toast.style.animation = 'toastOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}

const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function changeSlide() {
  if (!slides.length) return;
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
}

if (slides.length) {
  setInterval(changeSlide, 4000);
}

function addToCart(event, title, price, image) {
  if (event) event.stopPropagation();
  window.addToCart({
    title: title,
    price: price,
    image: image
  });
}

document.addEventListener('click', function (e) {
  if (e.target.classList.contains('cart-plus-btn')) {
    const idx = e.target.dataset.index;
    cart[idx].quantity++;
    saveCart();
  }
  if (e.target.classList.contains('cart-minus-btn')) {
    const idx = e.target.dataset.index;
    if (cart[idx].quantity > 1) cart[idx].quantity--;
    saveCart();
  }
  if (e.target.classList.contains('cart-remove-btn')) {
    const idx = e.target.dataset.index;
    cart.splice(idx, 1);
    saveCart();
    showToast('Item removed from cart');
  }
});

function filterByCategory(cat) {
  document.querySelector('#mens-products')?.scrollIntoView({ behavior: 'smooth' });
  filterProducts(cat, null);
}

function filterProducts(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const cards = document.querySelectorAll('.men-product-card');
  let count = 0;
  cards.forEach(card => {
    const cardCat = card.getAttribute('data-cat');
    const show = cat === 'all' || cardCat === cat;
    card.style.display = show ? '' : 'none';
    if (show) count++;
  });
  const countEl = document.getElementById('productCount');
  if (countEl) countEl.textContent = count;
}

function sortMenProducts(value) {
  const grid = document.getElementById('menProductGrid');
  if (!grid) return;
  const cards = Array.from(grid.querySelectorAll('.men-product-card'));
  if (value === 'low') {
    cards.sort((a, b) => +a.dataset.price - +b.dataset.price);
  } else if (value === 'high') {
    cards.sort((a, b) => +b.dataset.price - +a.dataset.price);
  } else if (value === 'az') {
    cards.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name));
  }
  cards.forEach(c => grid.appendChild(c));
}

const occasionMap = {
  wedding: ['sherwani', 'jodhpuri'],
  sangeet: ['kurta', 'indo'],
  haldi: ['kurta'],
  reception: ['sherwani', 'indo'],
  festival: ['kurta', 'dhoti'],
  casual: ['kurta'],
  party: ['indo', 'jacket']
};

function setOccasion(el, occ) {
  document.querySelectorAll('.occ-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');

  const cats = occ === 'all' ? null : (occasionMap[occ] || null);
  const cards = document.querySelectorAll('.men-product-card');
  let count = 0;
  cards.forEach(card => {
    const cardCat = card.getAttribute('data-cat');
    const show = !cats || cats.includes(cardCat);
    card.style.display = show ? '' : 'none';
    if (show) count++;
  });
  const countEl = document.getElementById('productCount');
  if (countEl) countEl.textContent = count;
  document.querySelector('#mens-products')?.scrollIntoView({ behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', function () {
  const user = localStorage.getItem('userName');
  const registerBtn = document.getElementById('registerBtn');
  const userNameSpan = document.getElementById('userName');
  const logoutDiv = document.querySelector('.logout');

  if (user) {
    if (registerBtn) registerBtn.style.display = 'none';
    if (userNameSpan) { userNameSpan.style.display = 'inline'; userNameSpan.innerText = 'Hello, ' + user; }
    if (logoutDiv) logoutDiv.style.display = 'block';
  } else {
    if (registerBtn) registerBtn.style.display = 'inline';
    if (userNameSpan) userNameSpan.style.display = 'none';
    if (logoutDiv) logoutDiv.style.display = 'none';
  }
});

function logout() {
  localStorage.removeItem("userName");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("token");
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("cart");
  localStorage.removeItem("favorites");
  localStorage.removeItem("wishlistData");
  location.reload();
}

document.addEventListener('DOMContentLoaded', function () {
  initScrollReveal();
  initBackToTop();
});

function scrollWeddingSlider(direction) {
  const slider = document.getElementById('weddingSlider');
  if (!slider) return;
  const card = slider.querySelector('.wedding-card');
  const cardWidth = card ? card.offsetWidth + 28 : 400;
  slider.scrollBy({
    left: direction * cardWidth,
    behavior: 'smooth'
  });
}

document.addEventListener("click", function(e) {
  if (e.target.classList.contains("color-dot")) {
    e.stopPropagation();
    
    const card = e.target.closest(".men-product-card") || e.target.closest(".product-card");
    if (!card) return;
    
    card.querySelectorAll(".color-dot").forEach(d => d.classList.remove("active"));
    e.target.classList.add("active");
    
    const newImgSrc = e.target.getAttribute("data-img");
    const imgElement = card.querySelector("img");
    
    if (newImgSrc && imgElement) {
      imgElement.style.transition = 'opacity 0.1s ease';
      imgElement.style.opacity = '0';
      
      const titleAttr = e.target.getAttribute("title");
      if (titleAttr) {
          const colorNameEl = card.querySelector(".color-name");
          if (colorNameEl) {
              colorNameEl.innerText = titleAttr;
          }
      }
      
      setTimeout(() => {
        imgElement.src = newImgSrc;
        imgElement.style.opacity = '1';
      }, 100);
    }
  }
});
