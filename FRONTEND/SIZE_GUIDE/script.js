/* === SIZE GUIDE COMPONENT - SHARED === */
/**
 * Injects the shared size guide banner and modal into the page.
 * Usage: Add <div id="size-guide-placeholder"></div> where you want the banner.
 */
function initSizeGuide() {
    const placeholder = document.getElementById('size-guide-placeholder');
    if (!placeholder) return;

    // Determine specific text based on current path
    const path = window.location.pathname.toUpperCase();
    let sizeGuideText = "Use our detailed size guide to find your perfect fit. We provide measurements for all styles.";
    if (path.includes('BRIDAL')) {
        sizeGuideText = "Use our detailed size guide to find your perfect fit. We offer custom bridal measurements.";
    } else if (path.includes('MEN')) {
        sizeGuideText = "Use our detailed size guide to find your perfect fit. We provide precise measurements for all menswear.";
    }

    placeholder.innerHTML = `
    <!-- SIZE GUIDE BANNER -->
    <section class="size-guide-banner">
      <div>
        <h3>Not Sure About Your Size?</h3>
        <p>${sizeGuideText}</p>
      </div>
      <button class="size-btn" data-bs-toggle="modal" data-bs-target="#sizeGuideModal">VIEW SIZE GUIDE</button>
    </section>

    <!-- SHARED SIZE GUIDE MODAL -->
    <div class="modal fade" id="sizeGuideModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-centered">
            <div class="modal-content" style="border:none; border-radius:15px; overflow:hidden; box-shadow:0 15px 35px rgba(0,0,0,0.2);">
                <div class="modal-header" style="background:#1a1a2e; color:white; padding:20px; border:none;">
                    <h5 class="modal-title" style="font-family:'Poppins', sans-serif; font-weight:600; letter-spacing:1px; margin:0 auto; padding-left:30px;">PREMIUM SIZE GUIDE</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body" style="padding:0;">
                    <div class="row g-0">
                        <div class="col-md-4" style="background:#faf8f5; padding:30px; text-align:center; border-right:1px solid #eee;">
                            <h6 style="color:#b08d57; font-weight:700; text-transform:uppercase; margin-bottom:20px; letter-spacing:1px;">How To Measure</h6>
                            <div style="text-align:left; font-size:13px; color:#555; line-height:1.7;">
                                <p><b>Chest/Bust:</b> Measure under your arms, around the fullest part of your chest.</p>
                                <p><b>Waist:</b> Measure around your natural waistline, keeping the tape comfortably loose.</p>
                                <p><b>Hips:</b> Measure around the fullest part of your body at the top of your leg.</p>
                            </div>
                            <div style="margin-top:20px; font-style:italic; font-size:12px; color:#888;">*All measurements are in inches</div>
                        </div>
                        <div class="col-md-8" style="padding:30px;">
                            <ul class="nav nav-pills mb-4" id="pills-tab" role="tablist" style="gap:10px;">
                                <li class="nav-item" role="presentation">
                                    <button class="nav-link active" id="size-tops-pill"
                                        style="border-radius:20px; padding:6px 20px; font-size:13px; font-weight:600; background-color:#1a1a2e; color:white;"
                                        data-bs-toggle="pill" data-bs-target="#kurtas" type="button">Tops & Kurtas</button>
                                </li>
                                <li class="nav-item" role="presentation">
                                    <button class="nav-link" id="size-bottoms-pill"
                                        style="border-radius:20px; padding:6px 20px; font-size:13px; font-weight:600; color:#1a1a2e; border:1px solid #eee;"
                                        data-bs-toggle="pill" data-bs-target="#bottoms" type="button">Bottoms & Pants</button>
                                </li>
                            </ul>
                            <div class="tab-content" id="pills-tabContent">
                                <div class="tab-pane fade show active" id="kurtas">
                                    <table class="table table-hover text-center" style="font-size:13px; vertical-align:middle;">
                                        <thead style="background:#f8f9fa; color:#1a1a2e;">
                                            <tr>
                                                <th>Size</th>
                                                <th>Chest (in)</th>
                                                <th>Waist (in)</th>
                                                <th>Hip (in)</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr><td style="font-weight:600;">XS</td><td>34</td><td>28</td><td>36</td></tr>
                                            <tr><td style="font-weight:600;">S</td><td>36</td><td>30</td><td>38</td></tr>
                                            <tr><td style="font-weight:600;">M</td><td>38</td><td>32</td><td>40</td></tr>
                                            <tr><td style="font-weight:600;">L</td><td>40</td><td>34</td><td>42</td></tr>
                                            <tr><td style="font-weight:600;">XL</td><td>42</td><td>36</td><td>44</td></tr>
                                            <tr><td style="font-weight:600;">XXL</td><td>44</td><td>38</td><td>46</td></tr>
                                        </tbody>
                                    </table>
                                </div>
                                <div class="tab-pane fade" id="bottoms">
                                    <table class="table table-hover text-center" style="font-size:13px; vertical-align:middle;">
                                        <thead style="background:#f8f9fa; color:#1a1a2e;">
                                            <tr>
                                                <th>Size</th>
                                                <th>Waist (in)</th>
                                                <th>Hip (in)</th>
                                                <th>Inseam (in)</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr><td style="font-weight:600;">XS</td><td>28</td><td>36</td><td>27</td></tr>
                                            <tr><td style="font-weight:600;">S</td><td>30</td><td>38</td><td>27.5</td></tr>
                                            <tr><td style="font-weight:600;">M</td><td>32</td><td>40</td><td>28</td></tr>
                                            <tr><td style="font-weight:600;">L</td><td>34</td><td>42</td><td>28.5</td></tr>
                                            <tr><td style="font-weight:600;">XL</td><td>36</td><td>44</td><td>29</td></tr>
                                            <tr><td style="font-weight:600;">XXL</td><td>38</td><td>46</td><td>29.5</td></tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;

    // Modal Tab UI Logic
    const topsBtn = document.getElementById('size-tops-pill');
    const bottomsBtn = document.getElementById('size-bottoms-pill');
    if(topsBtn && bottomsBtn) {
        topsBtn.addEventListener('click', () => {
            topsBtn.style.backgroundColor = '#1a1a2e';
            topsBtn.style.color = 'white';
            bottomsBtn.style.backgroundColor = 'transparent';
            bottomsBtn.style.color = '#1a1a2e';
            bottomsBtn.style.border = '1px solid #eee';
        });
        bottomsBtn.addEventListener('click', () => {
            bottomsBtn.style.backgroundColor = '#1a1a2e';
            bottomsBtn.style.color = 'white';
            bottomsBtn.style.border = 'none';
            topsBtn.style.backgroundColor = 'transparent';
            topsBtn.style.color = '#1a1a2e';
            topsBtn.style.border = '1px solid #eee';
        });
    }
}

// Global function to open size guide modal
function openSizeGuide() {
    const modalEl = document.getElementById('sizeGuideModal');
    if (modalEl) {
        const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
        modal.show();
    } else {
        console.error("Size Guide Modal not found in the DOM.");
    }
}

// Auto-initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSizeGuide);
} else {
    initSizeGuide();
}
