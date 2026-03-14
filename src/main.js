import './style.css'

// Daily Prices Data (Actual Rates for Kerala - March 14, 2026)
const dailyPrices = {
  gold18k: 11974,
  gold22k: 14635,
  gold24k: 15966,
  silver: 2900,
  date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
}

document.querySelector('#app').innerHTML = `
  <header>
    <nav id="navbar">
      <div class="container nav-content">
        <div class="logo gold-text">AJ GOLD</div>
        <div class="nav-links">
          <a href="#home">Home</a>
          <a href="#prices">Daily Prices</a>
          <a href="#collections">Collections</a>
          <a href="#contact">Contact</a>
        </div>
        <a href="https://wa.me/918157095105" target="_blank" class="btn btn-primary nav-btn">WhatsApp Us</a>
      </div>
    </nav>
  </header>

  <main>
    <!-- Hero Section -->
    <section id="home" class="hero">
      <div class="container" style="position: relative; z-index: 2;">
        <div class="animate-fade-in" style="max-width: 700px;">
          <div style="margin-bottom: 2rem;">
             <span class="gold-text" style="text-transform: uppercase; letter-spacing: 4px; font-weight: 600; font-size: 0.9rem;">Excellence in Craftsmanship</span>
          </div>
          <h1 style="font-size: 4.5rem; line-height: 1.1; margin-bottom: 1.5rem;">Adorn Yourself in <span class="gold-text">Royalty</span></h1>
          <p style="font-size: 1.25rem; color: var(--text-muted); margin-bottom: 2.5rem; max-width: 550px;">
            Experience the heritage of Kambil's most trusted jewelry house. Discover timeless gold, silver, and the exclusive Mahar collection.
          </p>
          <div style="display: flex; gap: 1.5rem;">
            <a href="#collections" class="btn btn-primary">Discover the Collections</a>
            <a href="#prices" class="btn btn-outline">Current Daily Prices</a>
          </div>
        </div>
      </div>
      <img src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" alt="Gold Jewelry Background" class="hero-img">
    </section>

    <!-- Daily Prices Section -->
    <section id="prices">
      <div class="container">
        <div style="text-align: center; margin-bottom: 5rem;">
          <h2 style="font-size: 3rem; margin-bottom: 1rem;">Today's <span class="gold-text">Gold Rate</span></h2>
          <p style="color: var(--text-muted);">Kerala Market Rate • Verified March 14, 2026</p>
        </div>
        
        <div class="price-grid">
          <!-- Gold 1 Gram -->
          <div class="glass-effect price-card" style="box-shadow: 0 0 40px rgba(212, 175, 55, 0.1); border-color: var(--primary);">
            <h3 style="color: var(--primary); font-size: 1.1rem; text-transform: uppercase; letter-spacing: 2px;">22K Gold (1g)</h3>
            <p style="color: var(--text-muted); margin-top: 0.5rem; font-size: 0.8rem;">Standard Rate</p>
            <div class="price-value gold-text" style="font-size: 2.8rem; margin: 1.5rem 0;">₹ ${dailyPrices.gold22k.toLocaleString('en-IN')}</div>
            <div style="height: 2px; width: 40px; background: var(--primary); margin: 0 auto 1.5rem;"></div>
            <p style="font-size: 0.85rem; opacity: 0.8; color: var(--text-muted);">BIS 916</p>
          </div>

          <!-- Gold 1 Pavan -->
          <div class="glass-effect price-card" style="box-shadow: 0 0 40px rgba(212, 175, 55, 0.1); border-color: var(--primary);">
            <h3 style="color: var(--primary); font-size: 1.1rem; text-transform: uppercase; letter-spacing: 2px;">22K Gold (Pavan)</h3>
            <p style="color: var(--text-muted); margin-top: 0.5rem; font-size: 0.8rem;">8 Grams Sovereign</p>
            <div class="price-value gold-text" style="font-size: 2.8rem; margin: 1.5rem 0;">₹ ${(dailyPrices.gold22k * 8).toLocaleString('en-IN')}</div>
            <div style="height: 2px; width: 40px; background: var(--primary); margin: 0 auto 1.5rem;"></div>
            <p style="font-size: 0.85rem; opacity: 0.8; color: var(--text-muted);">Traditional Standard</p>
          </div>

          <!-- Silver 1 Gram -->
          <div class="glass-effect price-card" style="border-color: var(--accent);">
            <h3 style="color: var(--accent); font-size: 1.1rem; text-transform: uppercase; letter-spacing: 2px;">Silver (1g)</h3>
            <p style="color: var(--text-muted); margin-top: 0.5rem; font-size: 0.8rem;">Fine Silverware</p>
            <div class="price-value" style="color: var(--accent); font-size: 2.8rem; margin: 1.5rem 0;">₹ 290</div>
            <div style="height: 2px; width: 40px; background: var(--accent); margin: 0 auto 1.5rem;"></div>
            <p style="font-size: 0.85rem; opacity: 0.8; color: var(--text-muted);">999 Purity</p>
          </div>

          <!-- Silver 100 Grams -->
          <div class="glass-effect price-card" style="border-color: var(--accent);">
            <h3 style="color: var(--accent); font-size: 1.1rem; text-transform: uppercase; letter-spacing: 2px;">Silver (100g)</h3>
            <p style="color: var(--text-muted); margin-top: 0.5rem; font-size: 0.8rem;">Bulk Ornament Rate</p>
            <div class="price-value" style="color: var(--accent); font-size: 2.8rem; margin: 1.5rem 0;">₹ 29,000</div>
            <div style="height: 2px; width: 40px; background: var(--accent); margin: 0 auto 1.5rem;"></div>
            <p style="font-size: 0.85rem; opacity: 0.8; color: var(--text-muted);">Market Standard</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Collections Section -->
    <section id="collections" style="background: rgba(255,255,255,0.01);">
      <div class="container">
        <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 4rem;">
            <div>
                <h2 style="font-size: 3rem; margin-bottom: 1rem;">Imperial <span class="gold-text">Collections</span></h2>
                <p style="color: var(--text-muted); max-width: 500px;">Each piece is a testament to our commitment to quality and artistic vision.</p>
            </div>
            <a href="https://www.instagram.com/ajgold_kambil" target="_blank" class="btn btn-outline">Explore More</a>
        </div>
        
        <div class="collection-grid">
          <div class="collection-item">
            <img src="https://images.unsplash.com/photo-1621245033773-059038363795?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" alt="Mahar Collection">
            <div class="collection-overlay">
              <h3 style="color: var(--primary); font-size: 1.75rem; margin-bottom: 0.5rem;">The Mahar Collection</h3>
              <p style="color: var(--text-light); opacity: 0.8;">Bespoke bridal sets designed for royalty. Exquisite necklaces and temple jewelry.</p>
            </div>
          </div>
          
          <div class="collection-item">
            <img src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" alt="Traditional Kerala">
            <div class="collection-overlay">
              <h3 style="color: var(--primary); font-size: 1.75rem; margin-bottom: 0.5rem;">Kerala Heritage</h3>
              <p style="color: var(--text-light); opacity: 0.8;">Traditional Palakka, Nagapada, and Manga Mala designs redefined.</p>
            </div>
          </div>
          
          <div class="collection-item">
            <img src="https://images.unsplash.com/photo-1588636412809-5835694a9749?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" alt="Modern Silver">
            <div class="collection-overlay">
              <h3 style="color: var(--accent); font-size: 1.75rem; margin-bottom: 0.5rem;">Aura Silver</h3>
              <p style="color: var(--text-light); opacity: 0.8;">Contemporary silver jewelry and housewares for modern living.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section id="contact">
      <div class="container">
        <div class="glass-effect" style="padding: 5rem; display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: center;">
          <div>
            <h2 style="font-size: 3.5rem; line-height: 1.1; margin-bottom: 2rem;">Visit Our <span class="gold-text">Store</span></h2>
            <p style="color: var(--text-muted); margin-bottom: 3rem; font-size: 1.1rem;">
              Experience the luxury in person. Our experts are ready to guide you through our collections and help you find the perfect piece.
            </p>
            
            <div class="contact-info">
              <div class="contact-item">
                <div class="contact-icon">📍</div>
                <div>
                  <h4 style="color: var(--primary); margin-bottom: 0.25rem;">Address</h4>
                  <p>Kambil Junction, Kannur,<br>Kerala - 670601</p>
                </div>
              </div>
              
              <div class="contact-item">
                <div class="contact-icon">📞</div>
                <div>
                  <h4 style="color: var(--primary); margin-bottom: 0.25rem;">Contact</h4>
                  <p>+91 81570 95105<br>+91 85940 45721</p>
                </div>
              </div>
              
              <div class="contact-item">
                <div class="contact-icon">✉️</div>
                <div>
                  <h4 style="color: var(--primary); margin-bottom: 0.25rem;">Email</h4>
                  <p>ajgoldkambil@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
          
          <div style="background: rgba(212, 175, 55, 0.03); border: 1px solid var(--primary); border-radius: 30px; padding: 3rem; text-align: center;">
            <div style="margin-bottom: 2rem;">
                <span class="gold-text" style="font-size: 2rem;">✨</span>
            </div>
            <h3 style="margin-bottom: 1.5rem; font-size: 1.75rem;">Join Our Community</h3>
            <p style="color: var(--text-muted); margin-bottom: 2.5rem;">Follow us on Instagram for daily updates on gold rates, new arrivals, and special offers.</p>
            <div style="display: flex; flex-direction: column; gap: 1rem;">
                <a href="https://www.instagram.com/ajgold_kambil" target="_blank" class="btn btn-primary" style="justify-content: center;">Follow @ajgold_kambil</a>
                <a href="https://wa.me/918157095105" target="_blank" class="btn btn-outline" style="justify-content: center;">WhatsApp Inquiry</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-content">
        <div style="grid-column: span 1;">
          <div class="logo gold-text" style="margin-bottom: 1.5rem;">AJ GOLD</div>
          <p style="color: var(--text-muted);">The hallmark of purity and trust in Kambil, Kannur. Specializing in Kerala's finest jewelry traditions since inception.</p>
        </div>
        <div>
          <h4 style="margin-bottom: 1.5rem; color: var(--primary);">Quick Links</h4>
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <a href="#home" style="color: var(--text-muted); text-decoration: none;">Home Overview</a>
            <a href="#prices" style="color: var(--text-muted); text-decoration: none;">Daily Rates</a>
            <a href="#collections" style="color: var(--text-muted); text-decoration: none;">Collections</a>
          </div>
        </div>
        <div>
          <h4 style="margin-bottom: 1.5rem; color: var(--primary);">Collections</h4>
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <a href="#" style="color: var(--text-muted); text-decoration: none;">Mahar Sets</a>
            <a href="#" style="color: var(--text-muted); text-decoration: none;">Wedding Rings</a>
            <a href="#" style="color: var(--text-muted); text-decoration: none;">Silver Ware</a>
          </div>
        </div>
        <div>
          <h4 style="margin-bottom: 1.5rem; color: var(--primary);">Business Hours</h4>
          <div style="display: flex; flex-direction: column; gap: 0.5rem;">
            <p style="color: var(--text-muted);">Mon - Sat: 9:30 - 19:30</p>
            <p style="color: var(--text-muted);">Sun: Closed</p>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 AJ Gold & Silver, Kambil. Designed with Excellence. All rights reserved.</p>
      </div>
    </div>
  </footer>
`

// Scroll Effects
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar')
    if (window.scrollY > 50) {
        nav.classList.add('scrolled')
    } else {
        nav.classList.remove('scrolled')
    }
})

// Mobile Navigation Toggle (Placeholder for future JS)
console.log('AJ Gold Website Initialized successfully.')
