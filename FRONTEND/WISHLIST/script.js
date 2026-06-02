document.addEventListener("DOMContentLoaded", function () {
  const grid = document.getElementById("wishlistGrid");
  const emptyState = document.getElementById("emptyState");
  const mainHeader = document.getElementById("mainWishlistHeader");

  function renderWishlist() {
    let wishlistData = JSON.parse(localStorage.getItem("wishlistData")) || [];

    if (wishlistData.length === 0) {
      grid.style.display = "none";
      if (mainHeader) mainHeader.style.display = "none";
      emptyState.style.display = "block";
      return;
    }

    grid.style.display = "grid";
    if (mainHeader) mainHeader.style.display = "block";
    emptyState.style.display = "none";
    grid.innerHTML = "";

    wishlistData.forEach(item => {
      // Fix links if they are relative from old data
      if (!item.link.includes('../WOMEN/') && !item.link.includes('../MEN/') && !item.link.includes('../BRIDAL/')) {
        if (item.id.startsWith('M-')) {
          item.link = '../MEN/' + item.link;
        } else if (item.id.startsWith('B-')) {
          item.link = '../BRIDAL/' + item.link;
        } else {
          item.link = '../WOMEN/' + item.link;
        }
      }

      // Fix missing Rupee symbol
      if (item.price && !item.price.includes('₹')) {
        item.price = '₹' + item.price;
      }

      const card = document.createElement("div");


      card.className = "product-card";
      card.innerHTML = `
        <button class="remove-btn" onclick="removeFromWishlist('${item.id}')" title="Remove from wishlist">
          <i class="fa fa-trash-can"></i>
        </button>
        <div class="image-wrapper" onclick="window.location.href='${item.link}'" style="cursor:pointer;">
          <img src="${item.img}" alt="${item.name}">
        </div>
        <div class="card-info">
          <h3>${item.name}</h3>
          <span class="price">${item.price}</span>
          <a href="${item.link}" class="btn-buy">VIEW PRODUCT</a>
        </div>
      `;



      grid.appendChild(card);
    });

  }

  window.removeFromWishlist = function (id) {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    let wishlistData = JSON.parse(localStorage.getItem("wishlistData")) || [];

    favorites = favorites.filter(item => item !== id);
    wishlistData = wishlistData.filter(item => item.id !== id);

    localStorage.setItem("favorites", JSON.stringify(favorites));
    localStorage.setItem("wishlistData", JSON.stringify(wishlistData));

    renderWishlist();
  };

  renderWishlist();
});
