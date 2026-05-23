<template>
  <nav class="navbar">
    <div class="container nav-content">
      <a href="/" class="logo">SHOP.CO</a>
      
      <button class="mobile-toggle" @click="menuOpen = !menuOpen" aria-label="Toggle menu">
        <span :class="{ active: menuOpen }"></span>
      </button>

      <ul class="nav-links" :class="{ open: menuOpen }">
        <li class="nav-item has-dropdown">
          <a href="#">Shop <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        </li>
        <li class="nav-item"><a href="#">On Sale</a></li>
        <li class="nav-item"><a href="#">New Arrivals</a></li>
        <li class="nav-item"><a href="#">Brands</a></li>
      </ul>

      <div class="nav-search">
        <svg class="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M17.5 17.5L13.875 13.875M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z" stroke="#999" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <input type="text" placeholder="Search for products..." />
      </div>

      <div class="nav-icons">
        <router-link to="/cart" class="icon-link cart-link" aria-label="Cart">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M2.52 1.64L4.32 1.96L5.29 13.43C5.38 14.39 6.19 15.12 7.15 15.11H16.88C17.79 15.12 18.57 14.44 18.68 13.54L19.38 7.89C19.48 7.11 18.89 6.41 18.1 6.31C18.04 6.3 4.66 6.28 4.66 6.28" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M12.13 9.9H14.85" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M6.83 18.39C7.15 18.39 7.42 18.67 7.41 18.99C7.41 19.31 7.15 19.58 6.83 19.58C6.5 19.58 6.24 19.31 6.24 18.99C6.24 18.67 6.5 18.39 6.83 18.39" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M17.16 18.39C17.49 18.39 17.75 18.67 17.75 18.99C17.75 19.31 17.49 19.58 17.16 19.58C16.84 19.58 16.57 19.31 16.57 18.99C16.57 18.67 16.84 18.39 17.16 18.39" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
        </router-link>
        <a href="#" class="icon-link" aria-label="Account">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M11 11C13.21 11 15 9.21 15 7C15 4.79 13.21 3 11 3C8.79 3 7 4.79 7 7C7 9.21 8.79 11 11 11ZM11 13C8.33 13 3 14.34 3 17V18C3 18.55 3.45 19 4 19H18C18.55 19 19 18.55 19 18V17C19 14.34 13.67 13 11 13Z" fill="black"/>
          </svg>
        </a>
      </div>
    </div>
  </nav>


</template>

<script>
import { cartStore } from '../store/cart.js'

export default {
  name: 'NavBar',
  data() {
    return {
      menuOpen: false
    }
  },
  computed: {
    cartCount() {
      return cartStore.totalItems
    },
    cartItems() {
      return cartStore.items
    },
    cartTotal() {
      return cartStore.totalPrice
    }
  }
}
</script>

<style scoped>
.navbar {
  background: var(--color-white);
  border-bottom: 1px solid #eee;
  padding: 16px 0;
  position: sticky;
  top: 0;
  z-index: 100;
}
.nav-content {
  display: flex;
  align-items: center;
  gap: 24px;
}
.logo {
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 700;
  color: var(--color-black);
  white-space: nowrap;
  letter-spacing: -1px;
}
.nav-links {
  display: flex;
  align-items: center;
  gap: 24px;
}
.nav-item a {
  font-size: 15px;
  color: var(--color-black);
  transition: opacity 0.2s;
  display: flex;
  align-items: center;
  gap: 4px;
}
.nav-item a:hover {
  opacity: 0.6;
}
.nav-search {
  flex: 1;
  max-width: 480px;
  position: relative;
  display: flex;
  align-items: center;
  background: var(--color-gray-light);
  border-radius: 62px;
  padding: 0 16px;
}
.search-icon {
  flex-shrink: 0;
}
.nav-search input {
  width: 100%;
  padding: 12px 12px;
  background: transparent;
  font-size: 14px;
  color: var(--color-text);
}
.nav-search input::placeholder {
  color: var(--color-gray);
}
.nav-icons {
  display: flex;
  align-items: center;
  gap: 14px;
}
.icon-link {
  display: flex;
  align-items: center;
  transition: opacity 0.2s;
}
.icon-link:hover {
  opacity: 0.6;
}
.cart-link {
  position: relative;
}
.cart-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background: var(--color-red, #FF3333);
  color: white;
  font-size: 11px;
  font-weight: 700;
  min-width: 18px;
  height: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  animation: badgePop 0.3s ease;
}
@keyframes badgePop {
  0% { transform: scale(0); }
  60% { transform: scale(1.3); }
  100% { transform: scale(1); }
}
.mobile-toggle {
  display: none;
  background: none;
  width: 28px;
  height: 24px;
  position: relative;
  flex-direction: column;
  justify-content: center;
}
.mobile-toggle span,
.mobile-toggle span::before,
.mobile-toggle span::after {
  display: block;
  width: 100%;
  height: 2px;
  background: var(--color-black);
  border-radius: 2px;
  transition: all 0.3s;
}
.mobile-toggle span::before,
.mobile-toggle span::after {
  content: '';
  position: absolute;
}
.mobile-toggle span::before { top: 4px; }
.mobile-toggle span::after { bottom: 4px; }
.mobile-toggle span.active { background: transparent; }
.mobile-toggle span.active::before { transform: rotate(45deg); top: 11px; }
.mobile-toggle span.active::after { transform: rotate(-45deg); bottom: 11px; }

@media (max-width: 868px) {
  .mobile-toggle {
    display: flex;
  }
  .nav-links {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--color-white);
    flex-direction: column;
    padding: 20px;
    border-bottom: 1px solid #eee;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    z-index: 99;
  }
  .nav-links.open {
    display: flex;
  }
  .nav-search {
    max-width: 240px;
  }
}
@media (max-width: 480px) {
  .nav-search {
    display: none;
  }
  .logo {
    font-size: 22px;
  }
}


</style>
