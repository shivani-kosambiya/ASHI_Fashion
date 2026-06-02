const products = {
  1: {
    title: "Pink Bridal Wedding Lehenga",
    price: "₹6,997",
    oldPrice: "₹9,995",
    desc: "A vision in red. This heirloom-quality lehenga features intricate zardosi handwork and traditional floral patterns. Each piece is hand-crafted over 150 hours to ensure perfection for your special day.",
    mainImage: "IMAGE/1.jpg",
    gallery: ["IMAGE/1.jpg", "IMAGE/2.jpg", "IMAGE/3.jpg"],
    badge: "Wedding Edit",
    rating: "★★★★★",
    ratingCount: "1,500+ Luxury Brides",
    material: "Pure Raw Silk with Satin Lining",
    care: "Dry clean only. Store in a breathable garment bag.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [

      { name: "Maroon", code: "#dd5c9dd2" }
    ],
    highlights: ["Detailed Zardosi Art", "Premium Silk Base", "Hand-crafted for 150+ hours"]
  },
  2: {
    title: "Gold Embroidered Saree for Reception",
    price: "₹7,996",
    oldPrice: "₹9,995",
    desc: "Elegance woven in gold. This pure silk saree features a heavy pallu and a delicate border with antique sequins. A timeless choice for a sangeet or reception ceremony.",
    mainImage: "IMAGE/4.jpg",
    gallery: ["IMAGE/4.jpg", "IMAGE/5.jpg", "IMAGE/6.jpg"],
    badge: "Regal Choice",
    rating: "★★★★★",
    ratingCount: "820 Reviews",
    material: "Hand-spun Banarasi Silk",
    care: "Dry clean only. Avoid direct spray of perfumes.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Champagne Gold", code: "#F7E7CE" },
      { name: "Ivory", code: "#FFFFF0" }
    ],
    highlights: ["Antique Sequin Work", "Hand-spun Banarasi Fabric", "Grand Heavy Pallu"]
  },
  3: {
    title: "DJ Night Wear for Bridal",
    price: "₹12,400",
    oldPrice: "₹15,500",
    desc: "The finishing touch for the perfect bride. This handcrafted jewellery set features premium Kundan stones and genuine pearl drops, echoing the grandeur of regal Indian heritage.",
    mainImage: "IMAGE/7.jpg",
    gallery: ["IMAGE/7.jpg", "IMAGE/8.jpg", "IMAGE/9.jpg"],
    badge: "Heritage Gem",
    rating: "★★★★★",
    ratingCount: "210 Reviews",
    material: "Brass base with 22K Gold Plating",
    care: "Wipe with soft cloth. Store in airtight box.",
    sizes: ["Adjustable"],
    colors: [
      { name: "Antique Silver", code: "#131111" }
    ],
    highlights: ["Premium Kundan Stones", "22K Gold Plating", "Adjustable Fit"]
  },
  4: {
    title: "Haldi Function Saree Outfit",
    price: "₹10,400",
    oldPrice: "₹12,500",
    desc: "The finishing touch for the perfect bride. This handcrafted jewellery set features premium Kundan stones and genuine pearl drops, echoing the grandeur of regal Indian heritage.",
    mainImage: "IMAGE/10.jpg",
    gallery: ["IMAGE/10.jpg", "IMAGE/11.jpg", "IMAGE/12.jpg"],
    badge: "Heritage Gem",
    rating: "★★★★★",
    ratingCount: "210 Reviews",
    material: "Brass base with 22K Gold Plating",
    care: "Wipe with soft cloth. Store in airtight box.",
    sizes: ["Adjustable"],
    colors: [
      { name: "Antique Silver", code: "#f3ef19" }
    ],
    highlights: ["Premium Kundan Stones", "22K Gold Plating", "Adjustable Fit"]
  },
  5: {
    title: "Mehndi Function Dress for Bridal",
    price: "₹15,100",
    oldPrice: "₹16,500",
    desc: "The finishing touch for the perfect bride. This handcrafted jewellery set features premium Kundan stones and genuine pearl drops, echoing the grandeur of regal Indian heritage.",
    mainImage: "IMAGE/13.jpg",
    gallery: ["IMAGE/13.jpg", "IMAGE/14.jpg", "IMAGE/15.jpg"],
    badge: "Heritage Gem",
    rating: "★★★★★",
    ratingCount: "210 Reviews",
    material: "Brass base with 22K Gold Plating",
    care: "Wipe with soft cloth. Store in airtight box.",
    sizes: ["Adjustable"],
    colors: [
      { name: "Antique Silver", code: "#8eaf42ff" }
    ],
    highlights: ["Premium Kundan Stones", "22K Gold Plating", "Adjustable Fit"]
  }
};

const urlParams = new URL(window.location.href).searchParams;
const id = urlParams.get("id") || "1";
const product = products[id];

if (product) {
  document.getElementById("productTitle").innerText = product.title;
  document.getElementById("productPrice").innerHTML = `${product.price} <span id="strikePrice">${product.oldPrice}</span>`;
  document.getElementById("productDesc").innerText = product.desc;
  document.getElementById("productBadge").innerText = product.badge;

  const mainDetailImage = document.getElementById("mainDetailImage");
  mainDetailImage.src = product.mainImage;

  const galleryThumbs = document.getElementById("galleryThumbs");
  galleryThumbs.innerHTML = product.gallery.map((img, idx) => `
    <img src="${img}" class="thumb-img ${idx === 0 ? 'active' : ''}" onclick="changeImg(this, '${img}')">
  `).join('');

  const colorOptions = document.getElementById("colorOptions");
  colorOptions.innerHTML = product.colors.map((c, idx) => `
    <div class="color-dot ${idx === 0 ? 'active' : ''}" style="background:${c.code}" onclick="selectColor(this, '${c.name}')"></div>
  `).join('');

  const sizeOptions = document.getElementById("sizeOptions");
  sizeOptions.innerHTML = product.sizes.map((s, idx) => `
    <div class="size-btn ${idx === 0 ? 'active' : ''}" onclick="selectSize(this, '${s}')">${s}</div>
  `).join('');

  renderTabContent('details');

  document.getElementById("buyNowBtn").addEventListener('click', handleAddToCart);
}

let selectedSize = product ? product.sizes[0] : "";
let selectedColor = product ? product.colors[0].name : "";

function changeImg(el, src) {
  document.querySelectorAll('.thumb-img').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById("mainDetailImage").src = src;
}

function selectColor(el, c) {
  document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
  el.classList.add('active');
  selectedColor = c;
}

function selectSize(el, s) {
  document.querySelectorAll('.size-btn').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  selectedSize = s;
}

function switchTab(el, tab) {
  document.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  renderTabContent(tab);
}

function renderTabContent(tab) {
  const content = document.getElementById("tabContent");
  if (tab === 'details') {
    content.innerHTML = `<ul>${product.highlights.map(h => `<li>${h}</li>`).join('')}</ul>`;
  } else if (tab === 'material') {
    content.innerHTML = `<p>${product.material}</p>`;
  } else if (tab === 'care') {
    content.innerHTML = `<p>${product.care}</p>`;
  }
}

function handleAddToCart() {
  if (window.addToCart) {
    window.addToCart({
      title: product.title,
      price: product.price,
      image: product.mainImage,
      size: selectedSize,
      color: selectedColor
    });

    const btn = document.getElementById("buyNowBtn");
    btn.innerText = "ADDED TO BAG ✓";
    btn.style.background = "#27ae60";
    btn.style.color = "white";
    setTimeout(() => {
      btn.innerText = "ADD TO CART";
      btn.style.background = "";
      btn.style.color = "";
    }, 2000);
  }
}

function toggleWishlist(btn) {
  const icon = btn.querySelector('i');
  if (icon.classList.contains('fa-regular')) {
    icon.classList.remove('fa-regular');
    icon.classList.add('fa-solid');
    btn.style.color = "#27ae60";
    btn.style.borderColor = "#27ae60";
  } else {
    icon.classList.remove('fa-solid');
    icon.classList.add('fa-regular');
    btn.style.color = "";
    btn.style.borderColor = "";
  }
}