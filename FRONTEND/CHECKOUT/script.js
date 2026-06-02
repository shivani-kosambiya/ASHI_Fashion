const API_URL = 'http://localhost:5001/api';
const cart = JSON.parse(localStorage.getItem("cart")) || [];

const checkoutItems = document.getElementById("checkoutItems");
const totalAmount = document.getElementById("totalAmount");
const fullName = document.getElementById("fullName");
const address = document.getElementById("address");
const city = document.getElementById("city");
const pincode = document.getElementById("pincode");
const phone = document.getElementById("phone");
const nameError = document.getElementById("nameError");
const addressError = document.getElementById("addressError");
const cityError = document.getElementById("cityError");
const pinError = document.getElementById("pinError");
const phoneError = document.getElementById("phoneError");

function loadCheckout(){
  checkoutItems.innerHTML = "";

  if(cart.length === 0){
    checkoutItems.innerHTML = `
      <div style="text-align:center; padding:40px 20px;">
        <div style="font-size:60px; color:#8b6f4e; margin-bottom:15px;"><i class="fa fa-bag-shopping"></i></div>
        <h3 style="font-family:var(--font-display); font-size:24px; margin-bottom:10px;">Your Cart is Empty</h3>
        <p style="color:#888; font-size:14px; margin-bottom:20px;">Add items to start shopping</p>
        <button onclick="location.href='../WOMEN/index.html'" style="padding:10px 25px; background:#1a1a1a; color:white; border:none; border-radius:8px; font-size:12px; letter-spacing:1px; cursor:pointer;">SHOP NOW</button>
      </div>`;
    if(totalAmount) totalAmount.innerText = "";
    return;
  }

  let total = 0;

  cart.forEach(item => {
    const price = parseFloat(item.price.replace(/[^0-9.]/g, ""));
    total += price * item.quantity;

    checkoutItems.innerHTML += `
      <div class="border p-2 mb-2">
        <img src="${item.image}" width="60">
        <h4>${item.title}</h4>
        <p>${item.price} x ${item.quantity}</p>
      </div>
    `;
  });

  totalAmount.innerText = "Total: ₹" + total.toFixed(2);
}

loadCheckout();

/* ===== FORM VALIDATION & PLACE ORDER ===== */

document.getElementById("checkoutForm").addEventListener("submit", function(e){
  e.preventDefault();

  let valid = true;

  nameError.innerText = "";
  addressError.innerText = "";
  cityError.innerText = "";
  pinError.innerText = "";
  phoneError.innerText = "";

  if(fullName.value.trim() === ""){
    nameError.innerText = "Full name required";
    valid = false;
  }

  if(address.value.trim() === ""){
    addressError.innerText = "Address required";
    valid = false;
  }

  if(city.value.trim() === ""){
    cityError.innerText = "City required";
    valid = false;
  }

  if(pincode.value.trim().length !== 6){
    pinError.innerText = "Enter valid pincode";
    valid = false;
  }

  if(phone.value.trim().length !== 10){
    phoneError.innerText = "Enter valid phone number";
    valid = false;
  }

  if(valid){
    const button = document.querySelector('#checkoutForm button');
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Placing Order...';
    button.disabled = true;

    const total = cart.reduce((sum, item) => {
      return sum + parseFloat(item.price.replace(/[^0-9.]/g, "")) * item.quantity;
    }, 0);

    const orderData = {
      fullName: fullName.value.trim(),
      email: localStorage.getItem('userEmail') || '',
      address: address.value.trim(),
      city: city.value.trim(),
      pincode: pincode.value.trim(),
      phone: phone.value.trim(),
      items: cart.map(item => ({
        title: item.title,
        price: parseFloat(item.price.replace(/[^0-9.]/g, "")),
        quantity: item.quantity,
        image: item.image
      })),
      total
    };

    fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(orderData)
    })
    .then(response => response.json())
    .then(data => {
      if(data.success){
        // Clear cart
        localStorage.removeItem('cart');
        
        // Show success message
        document.querySelector('.checkout-main').innerHTML = `
          <div style="grid-column:1/-1; text-align:center; padding:80px 20px; animation: slideUp 0.6s ease;">
            <div style="font-size:70px; margin-bottom:20px;">🎉</div>
            <h2 style="font-family:var(--font-display); font-size:40px; margin-bottom:10px;">Order Placed Successfully!</h2>
            <p style="color:var(--warm-gray); font-size:15px; margin-bottom:8px;">Thank you for shopping with ASHI Fashion</p>
            <p style="color:var(--gold); font-weight:600; font-size:14px; letter-spacing:1px; margin-bottom:30px;">Order ID: ${data.orderId}</p>
            <a href="../WOMEN/index.html" style="display:inline-block; padding:15px 40px; background:var(--charcoal); color:white; text-decoration:none; letter-spacing:3px; font-size:11px; text-transform:uppercase; border-radius:8px; transition:background 0.3s; font-weight:600;" onmouseover="this.style.background='#b08d57'" onmouseout="this.style.background='#1a1a1a'">CONTINUE SHOPPING</a>
          </div>`;
      } else {
        alert(data.message || 'Unable to place order.');
        button.innerHTML = 'Place Order';
        button.disabled = false;
      }
    })
    .catch((error) => {
      console.error('Error:', error);
      alert('Unable to connect to the server. Please make sure your backend is running on port 5000.');
      button.innerHTML = 'Place Order';
      button.disabled = false;
    });
  }
});