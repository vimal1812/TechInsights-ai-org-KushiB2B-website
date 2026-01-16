<template>
  <footer class="footer">
    <div class="footer-main">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <h3>Beyond Invitation</h3>
            <p>Your trusted B2B partner for premium wedding cards, invitation boxes, and wedding stationery since 2010.</p>
            <div class="social-links">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="LinkedIn">💼</a>
              <a href="#" aria-label="Twitter">🐦</a>
            </div>
          </div>
          
          <div class="footer-col">
            <h4>Shop</h4>
            <ul>
              <li><NuxtLink to="/products">All Products</NuxtLink></li>
              <li><NuxtLink to="/categories/wedding-cards">Wedding Cards</NuxtLink></li>
              <li><NuxtLink to="/categories/invitation-boxes">Invitation Boxes</NuxtLink></li>
              <li><NuxtLink to="/categories/accessories">Accessories</NuxtLink></li>
              <li><NuxtLink to="/custom-designs">Custom Designs</NuxtLink></li>
            </ul>
          </div>
          
          <div class="footer-col">
            <h4>Customer Service</h4>
            <ul>
              <li><NuxtLink to="/contact">Contact Us</NuxtLink></li>
              <li><NuxtLink to="/shipping">Shipping & Returns</NuxtLink></li>
              <li><NuxtLink to="/faq">FAQ</NuxtLink></li>
              <li><NuxtLink to="/bulk-orders">Bulk Orders</NuxtLink></li>
              <li><NuxtLink to="/samples">Request Samples</NuxtLink></li>
            </ul>
          </div>
          
          <div class="footer-col">
            <h4>Company</h4>
            <ul>
              <li><NuxtLink to="/about">About Us</NuxtLink></li>
              <li><NuxtLink to="/why-us">Why Choose Us</NuxtLink></li>
              <li><NuxtLink to="/testimonials">Testimonials</NuxtLink></li>
              <li><NuxtLink to="/blog">Blog</NuxtLink></li>
              <li><NuxtLink to="/careers">Careers</NuxtLink></li>
            </ul>
          </div>
          
          <div class="footer-col">
            <h4>Newsletter</h4>
            <p>Subscribe for exclusive B2B deals and updates</p>
            <NewsletterSubscribe variant="stacked" />
          </div>
        </div>
      </div>
    </div>
    
    <div class="footer-bottom">
      <div class="container flex-between">
        <p>&copy; 2024 Beyond Invitation. All rights reserved.</p>
        <div class="footer-legal">
          <NuxtLink to="/privacy">Privacy Policy</NuxtLink>
          <NuxtLink to="/terms">Terms & Conditions</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
// Footer component
</script>

<style scoped>
.footer {
  background-color: var(--color-gray-900);
  color: var(--color-gray-300);
  margin-top: var(--spacing-3xl);
}

.footer-main {
  padding: var(--spacing-3xl) 0 var(--spacing-xl);
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: var(--spacing-xl);
}

.footer-col h3 {
  color: var(--color-white);
  font-size: 1.5rem;
  margin-bottom: var(--spacing-md);
}

.footer-col h4 {
  color: var(--color-white);
  font-size: 1rem;
  margin-bottom: var(--spacing-md);
  font-weight: 600;
}

.footer-col p {
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--color-gray-400);
}

.footer-col ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-col ul li {
  margin-bottom: var(--spacing-sm);
}

.footer-col ul li a {
  color: var(--color-gray-400);
  font-size: 0.875rem;
  transition: color var(--transition-base);
}

.footer-col ul li a:hover {
  color: var(--color-accent);
}

.social-links {
  display: flex;
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);
}

.social-links a {
  font-size: 1.5rem;
  transition: transform var(--transition-base);
}

.social-links a:hover {
  transform: scale(1.2);
}

.newsletter-form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-md);
}

.newsletter-form .form-input {
  background-color: var(--color-gray-800);
  border-color: var(--color-gray-700);
  color: var(--color-white);
}

.newsletter-form .form-input::placeholder {
  color: var(--color-gray-500);
}

.footer-bottom {
  border-top: 1px solid var(--color-gray-800);
  padding: var(--spacing-lg) 0;
}

.footer-bottom p {
  font-size: 0.875rem;
  color: var(--color-gray-500);
  margin: 0;
}

.footer-legal {
  display: flex;
  gap: var(--spacing-lg);
}

.footer-legal a {
  color: var(--color-gray-500);
  font-size: 0.875rem;
}

.footer-legal a:hover {
  color: var(--color-accent);
}

@media (max-width: 1024px) {
  .footer-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }
  
  .footer-bottom {
    flex-direction: column;
    gap: var(--spacing-md);
    text-align: center;
  }
}
</style>
