import './App.css'

function App() {
  return (
    <>
      {/* Announcement Bar */}
      <div className="announcement-bar">
        Welcome to our store
      </div>

      {/* Header */}
      <header>
        <div className="header-icons">
          <svg className="icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <circle cx="11" cy="11" r="8" strokeWidth="2"/>
            <path d="M21 21l-4.35-4.35" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>

        <div className="logo">Mo In Earth</div>

        <div className="header-icons">
          <svg className="icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <svg className="icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
      </header>

      {/* Navigation */}
      <nav style={{justifyContent: 'center', padding: '20px'}}>
        <a href="#">Home</a>
        <a href="#">Catalog</a>
        <a href="#">Contact</a>
      </nav>

      {/* Hero Section with Logo Background */}
      <section className="hero">
        <div className="hero-content">
          <h1>Mo In Earth</h1>
          <p className="hero-subtitle">Stained Glass</p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <h2 className="section-title">Featured products</h2>

        <div className="products-grid">
          <div className="product-card">
            <div className="product-image">Product Image</div>
            <div className="product-info">
              <div className="product-title">Handmade Stained Glass</div>
              <div className="product-price">€45.00</div>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image">Product Image</div>
            <div className="product-info">
              <div className="product-title">Natural Earth Tones</div>
              <div className="product-price">€38.00</div>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image">Product Image</div>
            <div className="product-info">
              <div className="product-title">Artisan Collection</div>
              <div className="product-price">€52.00</div>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image">Product Image</div>
            <div className="product-info">
              <div className="product-title">Custom Design</div>
              <div className="product-price">€60.00</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div>
          <a href="#">About</a>
          <a href="#">Shop</a>
          <a href="#">Contact</a>
          <a href="#">Privacy Policy</a>
        </div>
        <p style={{marginTop: '20px', fontSize: '14px', opacity: '0.8'}}>
          © 2025 Mo In Earth. All rights reserved.
        </p>
      </footer>
    </>
  )
}

export default App
