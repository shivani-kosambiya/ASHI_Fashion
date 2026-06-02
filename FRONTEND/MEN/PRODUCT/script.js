const products = {
  1: {
    title: "Pashmina Kurta Pant Set for Men",
    price: "₹4,059",
    oldPrice: "₹5,799",
    desc: "Crafted from premium Pashmina blend, this Kurta Pant Set offers unmatched softness and elegance. Perfect for festive dinners, family gatherings, and casual celebrations. The intricate thread work at the neckline adds a touch of royalty.",
    mainImage: "IMAGE/1.jpg",
    gallery: ["IMAGE/1.jpg", "IMAGE/2.png", "IMAGE/3.png"],
    badge: "Festive Pick",
    rating: "★★★★★",
    ratingCount: "1,200+ Premium Reviews",
    material: "Premium Pashmina Blend with Cotton Lining",
    care: "Dry clean only. Store in a cool, dry place.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Beige", code: "#c8a882", img: "IMAGE/1.jpg" },
      { name: "Brown", code: "#4a3728", img: "IMAGE/2.png" },
      { name: "Navy", code: "#1b1b6dff", img: "IMAGE/3.png" }
    ],
    highlights: ["Premium Pashmina blend fabric", "Intricate thread work neckline", "Relaxed kurta with slim pant", "Comes with matching dupatta", "30% OFF — Limited Stock"]
  },
  2: {
    title: "Premium Mens Kurta Pant Set",
    price: "₹5,099",
    oldPrice: "₹5,999",
    desc: "Fresh and vibrant, this Pista Green Silk Kurta Pant Set is designed for the man who celebrates style. Light thread work embellishments make it ideal for Eid, Diwali, Sangeet, and festive occasions.",
    mainImage: "IMAGE/4.jpg",
    gallery: ["IMAGE/4.jpg", "IMAGE/5.png", "IMAGE/6.png"],
    badge: "Eid Special",
    rating: "★★★★★",
    ratingCount: "980+ Reviews",
    material: "Pure Silk with Thread Embroidery",
    care: "Gentle dry clean recommended. Do not wring.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Sky Blue", code: "#7699ceff", img: "IMAGE/4.jpg" },
      { name: "Cream", code: "#f5e6c8", img: "IMAGE/5.png" },
      { name: "Baby Pink", code: "#faa8efff", img: "IMAGE/6.png" }
    ],
    highlights: ["Vibrant Pista Green pure silk", "Subtle thread work detail", "Lightweight & breathable", "Perfect for Eid & Sangeet", "15% OFF this season"]
  },
  3: {
    title: "Sherwani Set With Minimalist Design",
    price: "₹19,199",
    oldPrice: "₹22,599",
    desc: "Exuding understated luxury, this Wine Sherwani Set is designed for the modern groom who prefers minimalist sophistication. The rich wine color with subtle embroidery creates a regal presence at any wedding ceremony.",
    mainImage: "IMAGE/7.jpg",
    gallery: ["IMAGE/7.jpg", "IMAGE/8.png", "IMAGE/9.png"],
    badge: "Bestseller",
    rating: "★★★★★",
    ratingCount: "1,500+ Groom Reviews",
    material: "Premium Silk Georgette with Resham Embroidery",
    care: "Dry clean only. Store in breathable garment bag.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Wine", code: "#722f37", img: "IMAGE/7.jpg" },
      { name: "Navy", code: "#151552ff", img: "IMAGE/8.png" },
      { name: "Gold", code: "#c8a862", img: "IMAGE/9.png" }
    ],
    highlights: ["Minimalist embroidery design", "Rich wine silk georgette", "Comes with churidar & stole", "Perfect for mehendi & reception", "BESTSELLER — 15% OFF"]
  },
  4: {
    title: "Silk Kurta Set With Artistic Brushstroke Print",
    price: "₹8,479",
    oldPrice: "₹10,599",
    desc: "A wearable work of art. This Multicolour Silk Kurta Set features an exclusive artistic brushstroke print that makes every piece unique. Perfect for Sangeet nights, cocktail parties, and fashion-forward festive occasions.",
    mainImage: "IMAGE/10.png",
    gallery: ["IMAGE/10.png", "IMAGE/11.png", "IMAGE/12.png"],
    badge: "Artist Edition",
    rating: "★★★★☆",
    ratingCount: "720+ Reviews",
    material: "Pure Chinon Silk with Digital Print",
    care: "Hand wash cold or dry clean. Do not tumble dry.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Sky Blue", code: "rgba(194, 227, 240, 1)", img: "IMAGE/10.png" },
      { name: "Navy", code: "#1a2e5e", img: "IMAGE/11.png" },
      { name: "Olive Green", code: "#95b44dff", img: "IMAGE/12.png" }
    ],
    highlights: ["Exclusive artistic brushstroke print", "Fluid Chinon silk drape", "Each piece is uniquely printed", "Ideal for Sangeet & cocktail", "20% OFF — Limited pieces"]
  },
  5: {
    title: "Embroidered Sherwani Kurta Set",
    price: "₹24,479",
    oldPrice: "₹28,799",
    desc: "The epitome of groom elegance. This Navy Blue Sherwani features dense zardosi and thread embroidery across the chest and cuffs. Crafted from premium silk, it commands attention at every wedding moment.",
    mainImage: "IMAGE/13.png",
    gallery: ["IMAGE/13.png", "IMAGE/14.png", "IMAGE/15.png"],
    badge: "Premium",
    rating: "★★★★★",
    ratingCount: "2,100+ Groom Reviews",
    material: "Pure Silk with Zardosi & Thread Embroidery",
    care: "Dry clean only. Store flat in garment bag.",
    sizes: ["38", "40", "42", "44", "46", "48", "50"],
    colors: [
      { name: "Light Coral Pink", code: "#f39c9cff", img: "IMAGE/13.png" },
      { name: "Muted Gold", code: "#c8a862", img: "IMAGE/14.png" },
      { name: "Maroon", code: "#800000", img: "IMAGE/15.png" }
    ],
    highlights: ["Dense Zardosi embroidery on chest & cuffs", "Premium pure silk base", "Comes with churidar, dupatta & mojris bag", "Perfect for Barat & Reception", "PREMIUM — 15% OFF"]
  },
  6: {
    title: "Kurta Jacket Set With Embroidery",
    price: "₹12,400",
    oldPrice: "₹15,500",
    desc: "Bold, powerful, and effortlessly stylish. This Black Kurta Jacket Set features a structured embroidered jacket paired with a minimal kurta and straight pant. Ideal for grooms, groomsmen, and fashion-conscious men.",
    mainImage: "IMAGE/16.jpg",
    gallery: ["IMAGE/16.jpg", "IMAGE/17.png", "IMAGE/18.png"],
    badge: "New Arrival",
    rating: "★★★★★",
    ratingCount: "860+ Reviews",
    material: "Raw Silk Jacket with Viscose Kurta",
    care: "Dry clean strongly recommended. Steam press only.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Soft Purple", code: "#c5a2ff", img: "IMAGE/16.jpg" },
      { name: "Soft Blue", code: "#8fa9db", img: "IMAGE/17.png" },
      { name: "Pastel Green", code: "#aeecae", img: "IMAGE/18.png" }
    ],
    highlights: ["Structured raw silk jacket", "Embroidery on collar & buttons", "Versatile — wear with or without jacket", "Ideal for reception & cocktail", "20% OFF this season"]
  },
  7: {
    title: "Chinon Indo Western Set With Zardosi Work",
    price: "₹17,996",
    oldPrice: "₹19,995",
    desc: "Radiate warmth and energy in this stunning Orange Chinon Indo-Western Set. The zardosi embroidery adds a luxurious touch to the contemporary silhouette, making it a standout choice for Sangeet night and festive events.",
    mainImage: "IMAGE/19.png",
    gallery: ["IMAGE/19.png", "IMAGE/20.png", "IMAGE/21.png"],
    badge: "Trending",
    rating: "★★★★★",
    ratingCount: "640+ Reviews",
    material: "Chinon Fabric with Zardosi Embroidery",
    care: "Dry clean only. Avoid direct sunlight for storage.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Orange", code: "#f05c22ff", img: "IMAGE/19.png" },
      { name: "Gold", code: "#a09377ff", img: "IMAGE/20.png" },
      { name: "Teal", code: "#008080", img: "IMAGE/21.png" }
    ],
    highlights: ["Vibrant orange Chinon fabric", "Zardosi hand embroidery details", "Modern Indo-Western silhouette", "Perfect for Sangeet & Cocktail", "10% OFF — New Season"]
  },
  8: {
    title: "Beige Silk Nehru Jacket Kurta Set with Resham Work",
    price: "₹6,999",
    oldPrice: "₹8,999",
    desc: "Timeless and versatile, this Beige Nehru Jacket Kurta Set combines classic Indian craftsmanship with modern comfort. The delicate Resham embroidery elevates the look, making it perfect for family functions, festivals, and receptions.",
    mainImage: "IMAGE/22.jpg",
    gallery: ["IMAGE/22.jpg", "IMAGE/23.png", "IMAGE/24.png"],
    badge: "New",
    rating: "★★★★★",
    ratingCount: "430+ Reviews",
    material: "Pure Silk Kurta with Resham Embroidered Jacket",
    care: "Dry clean recommended. Iron on low heat.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Ivory", code: "#f5e6c8", img: "IMAGE/22.jpg" },
      { name: "Beige", code: "#c8a882", img: "IMAGE/23.png" },
      { name: "Brown", code: "#4a3728", img: "IMAGE/24.png" }
    ],
    highlights: ["Classic Nehru collar jacket", "Delicate Resham embroidery", "Comfortable silk kurta base", "Perfect for family functions & festivals", "NEW ARRIVAL — 22% OFF"]
  },
  101: {
    title: "Royal Gold Embroidered Sherwani",
    price: "₹22,499",
    oldPrice: "₹26,999",
    desc: "Crafted for the discerning groom, this Royal Gold Sherwani features intricate zardosi embroidery on premium silk. A statement piece that defines timeless wedding elegance.",
    mainImage: "IMAGE/25.png",
    gallery: ["IMAGE/25.png", "IMAGE/26.png", "IMAGE/27.png"],
    badge: "Wedding Special",
    rating: "★★★★★",
    ratingCount: "1,100+ Groom Reviews",
    material: "Pure Silk with Zardosi Embroidery",
    care: "Dry clean only. Store in breathable garment bag.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Gold", code: "#722f37", img: "IMAGE/25.png" },
      { name: "Ivory", code: "#0b0069ff", img: "IMAGE/26.png" },
      { name: "Deep Maroon", code: "#f7a4e5ff", img: "IMAGE/27.png" }
    ],
    highlights: ["Hand-crafted zardosi work", "Premium silk base fabric", "Comes with matching churidar & dupatta", "Dry clean recommended"]
  },
  102: {
    title: "Classic Jodhpuri Tuxedo Set",
    price: "₹18,999",
    oldPrice: "₹22,500",
    desc: "The perfect fusion of Indian royalty and western sophistication. Our Jodhpuri Tuxedo Set features subtle bandhgala collar with modern slim-fit trousers — ideal for the modern groom.",
    mainImage: "IMAGE/28.png",
    gallery: ["IMAGE/28.png", "IMAGE/29.png", "IMAGE/30.png"],
    badge: "Groom's Pick",
    rating: "★★★★★",
    ratingCount: "780+ Reviews",
    material: "Wool-Silk Blend with Satin Lapels",
    care: "Dry clean only. Press with steam iron on low.",
    sizes: ["38", "40", "42", "44"],
    colors: [
      { name: "Midnight Black", code: "#fdc8f9ff", img: "IMAGE/28.png" },
      { name: "Navy Blue", code: "#b7f5b2ff", img: "IMAGE/29.png" },
      { name: "Deep Maroon", code: "#a3dbf5ff", img: "IMAGE/30.png" }
    ],
    highlights: ["Bandhgala collar design", "Slim-fit modern silhouette", "Satin-finish lapels", "Lightweight wool-silk blend"]
  },
  103: {
    title: "Fusion Indo-Western Groom Set",
    price: "₹17,996",
    oldPrice: "₹19,995",
    desc: "Break tradition with style. This Fusion Indo-Western Set combines a structured jacket with draped dhoti trousers — a contemporary groom look that commands attention at any wedding.",
    mainImage: "IMAGE/31.png",
    gallery: ["IMAGE/31.png", "IMAGE/32.png", "IMAGE/33.png"],
    badge: "Trending",
    rating: "★★★★☆",
    ratingCount: "620+ Reviews",
    material: "Chinon & Georgette with Zardosi Accents",
    care: "Dry clean recommended. Avoid direct sunlight.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Royal Blue", code: "#010305ff", img: "IMAGE/31.png" },
      { name: "Teal", code: "#0e0f4dff", img: "IMAGE/32.png" },
      { name: "Burgundy", code: "#5e2008ff", img: "IMAGE/33.png" }
    ],
    highlights: ["Structured fusion jacket", "Draped dhoti trousers", "Zardosi accent work", "Perfect for reception & sangeet"]
  },
  104: {
    title: "Majestic Gold Zari Achkan Set",
    price: "₹24,499",
    oldPrice: "₹28,999",
    desc: "Inspired by Mughal royalty, this Gold Zari Achkan Set is crafted for the groom who wants to make a heritage statement. Rich zari weaving on a silk base with a fitted silhouette.",
    mainImage: "IMAGE/34.jpg",
    gallery: ["IMAGE/34.jpg", "IMAGE/35.png ", "IMAGE/36.png"],
    badge: "Heritage Edition",
    rating: "★★★★★",
    ratingCount: "950+ Reviews",
    material: "Pure Silk with Gold Zari Weaving",
    care: "Dry clean only. Store flat in garment bag.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Gold & Cream", code: "#8b0000", img: "IMAGE/34.jpg" },
      { name: "Red & Gold", code: "#eff148ff", img: "IMAGE/35.png" },
      { name: "Navy & Gold", code: "#0a5308ff", img: "IMAGE/36.png" }
    ],
    highlights: ["Pure silk with real gold zari", "Mughal-inspired fitted silhouette", "Comes with churidar & stole", "Museum-quality craftsmanship"]
  }
};


const urlParams = new URL(window.location.href).searchParams;
const id = urlParams.get("id") || "1";
const product = products[id];

let selectedSize = product ? product.sizes[0] : "";
let selectedColor = product ? product.colors[0].name : "";

if (product) {
  document.getElementById("productTitle").innerText = product.title + " - " + selectedColor;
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
    <div class="color-dot ${idx === 0 ? 'active' : ''}" style="background:${c.code}" onclick="selectColor(this, '${c.name}', '${c.img || ''}')" title="${c.name}"></div>
  `).join('');

  const sizeOptions = document.getElementById("sizeOptions");
  sizeOptions.innerHTML = product.sizes.map((s, idx) => `
    <div class="size-btn ${idx === 0 ? 'active' : ''}" onclick="selectSize(this, '${s}')">${s}</div>
  `).join('');

  renderTabContent('details');

  document.getElementById("buyNowBtn").addEventListener('click', handleAddToCart);
}

function changeImg(el, src) {
  document.querySelectorAll('.thumb-img').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById("mainDetailImage").src = src;
}

function selectColor(el, c, img) {
  document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
  el.classList.add('active');
  selectedColor = c;

  // Update heading detail with selected color
  document.getElementById("productTitle").innerText = product.title + " - " + selectedColor;

  if (img) {
    const mainImage = document.getElementById("mainDetailImage");
    if (mainImage) {
      mainImage.style.opacity = '0';
      mainImage.style.transition = 'opacity 0.1s ease';
      setTimeout(() => {
        mainImage.src = img;
        mainImage.style.opacity = '1';
      }, 100);

      document.querySelectorAll('.thumb-img').forEach(thumb => {
        if (thumb.src.split('/').pop() === img.split('/').pop()) {
          thumb.classList.add('active');
        } else {
          thumb.classList.remove('active');
        }
      });
    }
  } else {
    // Fade image to simulate color change visually if no image specified
    const mainImage = document.getElementById("mainDetailImage");
    if (mainImage) {
      mainImage.style.opacity = '0';
      mainImage.style.transition = 'opacity 0.1s ease';
      setTimeout(() => {
        mainImage.style.opacity = '1';
      }, 100);
    }
  }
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
  const selectedColorObj = product.colors.find(c => c.name === selectedColor);
  const cartImage = selectedColorObj && selectedColorObj.img ? selectedColorObj.img : product.mainImage;

  if (window.addToCart) {
    window.addToCart({
      title: product.title + " - " + selectedColor,
      price: product.price,
      image: cartImage,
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
