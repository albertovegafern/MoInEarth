<template>
  <div>
    <!-- Announcement Bar -->
    <div class="announcement-bar">
      Welcome to our store
    </div>

    <!-- Header -->
    <header>
      <div class="header-icons">
        <svg class="icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <circle cx="11" cy="11" r="8" stroke-width="2"/>
          <path d="M21 21l-4.35-4.35" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </div>

      <div class="logo">Mo In Earth</div>

      <div class="header-icons">
        <svg class="icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        <svg class="icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      </div>
    </header>

    <!-- Navigation -->
    <nav style="justify-content: center; padding: 20px;">
      <a href="#">Home</a>
      <a href="#">Catalog</a>
      <a href="#">Contact</a>
    </nav>

    <!-- Hero Section with Logo Background -->
    <section class="hero">
      <div class="hero-content">
        <h1>Mo In Earth</h1>
        <p class="hero-subtitle">Stained Glass</p>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="featured-section">
      <h2 class="section-title">Featured products</h2>

      <div class="products-grid">
        <div class="product-card">
          <div class="product-image">Product Image</div>
          <div class="product-info">
            <div class="product-title">Handmade Stained Glass</div>
            <div class="product-price">€45.00</div>
          </div>
        </div>

        <div class="product-card">
          <div class="product-image">Product Image</div>
          <div class="product-info">
            <div class="product-title">Natural Earth Tones</div>
            <div class="product-price">€38.00</div>
          </div>
        </div>

        <div class="product-card">
          <div class="product-image">Product Image</div>
          <div class="product-info">
            <div class="product-title">Artisan Collection</div>
            <div class="product-price">€52.00</div>
          </div>
        </div>

        <div class="product-card">
          <div class="product-image">Product Image</div>
          <div class="product-info">
            <div class="product-title">Custom Design</div>
            <div class="product-price">€60.00</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer>
      <div>
        <a href="#">About</a>
        <a href="#">Shop</a>
        <a href="#">Contact</a>
        <a href="#">Privacy Policy</a>
      </div>
      <p style="margin-top: 20px; font-size: 14px; opacity: 0.8;">
        © 2025 Mo In Earth. All rights reserved.
      </p>
    </footer>
  </div>
</template>

<script setup>
// Vue 3 Composition API
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
  color: #333;
  background-color: #fff;
}

/* Announcement Bar */
.announcement-bar {
  background-color: #2c5f6f;
  color: white;
  text-align: center;
  padding: 8px 20px;
  font-size: 13px;
  letter-spacing: 0.5px;
}

/* Header */
header {
  background-color: #fff;
  padding: 20px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #e8e8e8;
}

.logo {
  font-size: 24px;
  font-weight: 300;
  letter-spacing: 2px;
  color: #333;
}

nav {
  display: flex;
  gap: 40px;
  align-items: center;
}

nav a {
  text-decoration: none;
  color: #666;
  font-size: 14px;
  transition: color 0.3s;
  border-bottom: 2px solid transparent;
  padding-bottom: 2px;
}

nav a:hover {
  color: #2c5f6f;
  border-bottom-color: #2c5f6f;
}

.header-icons {
  display: flex;
  gap: 20px;
  align-items: center;
}

.icon {
  width: 20px;
  height: 20px;
  cursor: pointer;
  color: #666;
  transition: color 0.3s;
}

.icon:hover {
  color: #2c5f6f;
}

/* Hero Section with Logo Background */
.hero {
  position: relative;
  height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f8f6f3;
  margin-bottom: 60px;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 500px;
  height: 500px;
  background-image: url('/logo.jpeg');
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  opacity: 0.25;
  z-index: 0;
}

.hero-content {
  text-align: center;
  color: #2c5f6f;
  z-index: 1;
  position: relative;
}

.hero h1 {
  font-size: 72px;
  font-weight: 300;
  letter-spacing: 4px;
  text-shadow: 2px 2px 4px rgba(255,255,255,0.8);
  margin-bottom: 10px;
}

.hero-subtitle {
  font-size: 36px;
  font-weight: 300;
  letter-spacing: 3px;
  text-shadow: 2px 2px 4px rgba(255,255,255,0.8);
}

/* Featured Products Section */
.featured-section {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px 80px;
}

.section-title {
  text-align: center;
  font-size: 28px;
  font-weight: 300;
  letter-spacing: 2px;
  margin-bottom: 50px;
  color: #333;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  margin-top: 40px;
}

.product-card {
  background: #fff;
  border: 1px solid #e8e8e8;
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.product-image {
  width: 100%;
  height: 350px;
  background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: #999;
}

.product-info {
  padding: 20px;
  text-align: center;
}

.product-title {
  font-size: 16px;
  font-weight: 400;
  margin-bottom: 10px;
  color: #333;
}

.product-price {
  font-size: 18px;
  color: #2c5f6f;
  font-weight: 500;
}

/* Footer */
footer {
  background-color: #2c5f6f;
  color: white;
  text-align: center;
  padding: 40px 20px;
  margin-top: 60px;
}

footer a {
  color: white;
  text-decoration: none;
  margin: 0 15px;
}

footer a:hover {
  text-decoration: underline;
}

/* Responsive */
@media (max-width: 768px) {
  header {
    flex-direction: column;
    gap: 20px;
    padding: 20px;
  }

  nav {
    gap: 20px;
  }

  .hero h1 {
    font-size: 48px;
  }

  .hero-subtitle {
    font-size: 24px;
  }

  .hero::before {
    width: 350px;
    height: 350px;
  }

  .products-grid {
    grid-template-columns: 1fr;
  }
}
</style>
