/* === FOOTER COMPONENT - CENTRALIZED === */
/**
 * Injects the shared footer and newsletter into the page.
 * Requirements: An element with id="footer-placeholder" must exist.
 */
function initFooter() {
    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (!footerPlaceholder) {
        console.warn('Footer placeholder not found. Ensure <div id="footer-placeholder"></div> is present.');
        return;
    }

    footerPlaceholder.innerHTML = `
    <!-- NEWSLETTER -->
    <section class="newsletter-section reveal">
        <h2>Stay in Style</h2>
        <p>Subscribe to receive exclusive offers, new arrivals & styling tips</p>
        <div class="newsletter-form">
            <input type="email" placeholder="Enter your email address" id="newsletterEmail">
            <button onclick="subscribeNewsletter()">SUBSCRIBE</button>
        </div>
    </section>

    <!-- FOOTER -->
    <footer class="footer">
        <div class="footer-container">
            <div class="footer-col">
                <h3>DESIGNER WEAR</h3>
                <a href="#">Salwar Kameez</a>
                <a href="#">Sarees</a>
                <a href="#">Lehenga</a>
                <a href="#">Gowns</a>
                <a href="#">Kidswear</a>
                <a href="#">Saree Blouse</a>
                <a href="#">Kurtis</a>
                <a href="#">Indowestern Styles</a>
                <a href="#">Mens</a>
                <a href="#">Accessories</a>
            </div>

            <div class="footer-col">
                <h3>ABOUT US</h3>
                <a href="#">About Us</a>
                <a href="#">Contact Us</a>
                <a href="#">Blog</a>
                <a href="#">Web Stories</a>
                <a href="#">Testimonial</a>
                <a href="#">Press</a>
                <a href="#">Lookbook</a>
                <a href="#">Our Stores</a>
                <a href="#">Video Call Appointment</a>
                <a href="#">Careers</a>
            </div>

            <div class="footer-col">
                <h3>POLICIES</h3>
                <a href="#">Terms & Conditions</a>
                <a href="#">Shipping</a>
                <a href="#">Returns</a>
                <a href="#">Privacy Policy</a>
                <a href="#">Payment Policy</a>
                <a href="#">FAQ's</a>
                <a href="#">Sustainability</a>
                <a href="#">Grievances</a>
            </div>

            <div class="footer-col">
                <h3>MY ACCOUNT</h3>
                <a href="#">Shopping Bag</a>
                <a href="#">Wishlist</a>
                <a href="#">Order History</a>
                <a href="#">Order Tracking</a>
                <a href="#">Buy in bulk</a>
            </div>

            <div class="footer-col">
                <h3>FOLLOW US</h3>
                <a href="#"><i class="fa-brands fa-instagram"></i> Instagram</a>
                <a href="#"><i class="fa-brands fa-facebook"></i> Facebook</a>
                <a href="#"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
                <a href="#"><i class="fa-brands fa-youtube"></i> YouTube</a>
                <a href="#"><i class="fa-brands fa-pinterest"></i> Pinterest</a>
                <a href="#"><i class="fa-brands fa-twitter"></i> Twitter</a>
            </div>

            <div class="footer-col">
                <h3>GET IN TOUCH</h3>
                <a href="tel:+912248900416"><i class="fa fa-phone"></i> +91 (22) 4890 0416</a>
                <a href="mailto:info@ashifashion.com"><i class="fa fa-envelope"></i> info@ashifashion.com</a>
            </div>
        </div>

        <div class="footer-bottom">
            © 2007 - 2026 ASHI Fashion Private Limited | All Rights Reserved
        </div>
    </footer>
    `;

    // Initialize Newsletter function if not exists
        window.subscribeNewsletter = async function() {
            const emailInput = document.getElementById('newsletterEmail');
            if (!emailInput) return;

            const email = emailInput.value.trim();
            if (!email || !email.includes('@')) {
                alert("Please enter a valid email");
                return;
            }

            try {
                const response = await fetch('http://localhost:5001/api/subscribe', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email })
                });

                const data = await response.json();

                if (data.success) {
                    alert(data.message || "Thank you for subscribing! ✦");
                    emailInput.value = '';
                } else {
                    alert(data.message || "Something went wrong.");
                }
            } catch (error) {
                console.error('Error:', error);
                alert("Server is currently offline. Please try again later.");
            }
        };
}

// Auto-initialize when the script is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFooter);
} else {
    initFooter();
}
