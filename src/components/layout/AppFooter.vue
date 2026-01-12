<template>
  <footer class="app-footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <h5 class="footer-title">Leafy Reads</h5>
          <p class="footer-text">Your gateway to discovering amazing books and authors.</p>
        </div>
        
        <div class="footer-section">
          <h6 class="footer-subtitle">Quick Links</h6>
          <ul class="footer-links">
            <li><router-link to="/">Home</router-link></li>
            <li><router-link to="/books">Books</router-link></li>
            <li><router-link to="/authors">Authors</router-link></li>
            <li><router-link to="/about">About</router-link></li>
          </ul>
        </div>

        <div class="footer-section">
          <h6 class="footer-subtitle">Legal</h6>
          <ul class="footer-links">
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; {{ currentYear }} Leafy Reads. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
const currentYear = new Date().getFullYear()
</script>

<style scoped>
.app-footer {
  background: #d39d55;
  color: #fefdfb;
  padding: 2rem 0 1rem 0;
  margin-top: 3rem;
  box-shadow: 0 4px 20px rgba(160, 137, 99, 0.2);
  backdrop-filter: blur(10px);
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid rgba(254, 253, 251, 0.2);
}

.footer-section {
  animation: slideUp 0.5s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.footer-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  letter-spacing: -0.5px;
}

.footer-subtitle {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  opacity: 0.95;
}

.footer-text {
  font-size: 0.95rem;
  opacity: 0.85;
  line-height: 1.6;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-bottom: 0.75rem;
}

.footer-links a {
  color: #fefdfb;
  text-decoration: none;
  transition: all 0.3s ease;
  position: relative;
  display: inline-block;
}

.footer-links a::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background: #fefdfb;
  transition: width 0.3s ease;
}

.footer-links a:hover {
  color: #fefdfb;
}

.footer-links a:hover::after {
  width: 100%;
}

.footer-bottom {
  text-align: center;
  padding-top: 1.5rem;
  font-size: 0.85rem;
  opacity: 0.8;
}

/* Responsive design */
@media (max-width: 768px) {
  .app-footer {
    padding: 2rem 0 1rem 0;
  }

  .footer-content {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    margin-bottom: 1.5rem;
    padding-bottom: 1.5rem;
  }

  .footer-title {
    font-size: 1.25rem;
  }

  .footer-subtitle {
    font-size: 0.9rem;
  }
}
</style>