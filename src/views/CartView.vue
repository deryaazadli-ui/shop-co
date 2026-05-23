<template>
  <div class="cart-page">
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">Home</router-link>
        <span>&gt;</span>
        <span class="current">Cart</span>
      </div>

      <h1 class="page-title">YOUR CART</h1>

      <div class="cart-layout">
        <div class="cart-items-container">
          <div v-if="cartItems.length === 0" class="empty-cart">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none"><path d="M6 6L10 8L12 30C12.2 32 13.6 33.6 15.6 33.6H37.2C38.8 33.6 40.2 32.4 40.4 30.8L42 17.4C42.2 15.6 40.8 14 39 13.8C38.8 13.8 10 13.8 10 13.8" stroke="#ccc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <h2>Your cart is empty</h2>
            <router-link to="/" class="btn-continue">Continue Shopping</router-link>
          </div>

          <div v-else class="cart-items-list">
            <div v-for="(item, index) in cartItems" :key="item.id" class="cart-item">
              <div class="item-image">
                <img :src="item.image" :alt="item.name" />
              </div>
              <div class="item-details">
                <div class="item-header">
                  <h3 class="item-name">{{ item.name }}</h3>
                  <button class="btn-remove" @click="removeItem(item.id)" aria-label="Remove item">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M3 6H21M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6M10 11V17M14 11V17" stroke="#FF3333" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </button>
                </div>
                <div class="item-meta">
                  <p>Size: <span>{{ item.size }}</span></p>
                  <p>Color: <span>{{ item.color }}</span></p>
                </div>
                <div class="item-bottom">
                  <div class="item-price">${{ item.price }}</div>
                  <div class="quantity-selector">
                    <button @click="decrementQuantity(item.id)" aria-label="Decrease quantity">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3.33334 8H12.6667" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </button>
                    <span>{{ item.quantity }}</span>
                    <button @click="incrementQuantity(item.id)" aria-label="Increase quantity">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 3.33334V12.6667M3.33334 8H12.6667" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="order-summary">
          <h2 class="summary-title">Order Summary</h2>
          <div class="summary-details">
            <div class="summary-row">
              <span>Subtotal</span>
              <span class="amount">${{ subtotal }}</span>
            </div>
            <div class="summary-row">
              <span>Discount (-20%)</span>
              <span class="amount discount">-${{ discountAmount }}</span>
            </div>
            <div class="summary-row">
              <span>Delivery Fee</span>
              <span class="amount">${{ deliveryFee }}</span>
            </div>
            <hr class="summary-divider" />
            <div class="summary-row total-row">
              <span>Total</span>
              <span class="amount">${{ total }}</span>
            </div>
          </div>

          <div class="promo-code">
            <div class="promo-input-wrapper">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" class="promo-icon">
                <path d="M20.59 13.41L13.42 20.58C13.2343 20.766 13.0137 20.9135 12.7709 21.0141C12.5281 21.1148 12.268 21.1666 12.005 21.1666C11.742 21.1666 11.4819 21.1148 11.2391 21.0141C10.9963 20.9135 10.7757 20.766 10.59 20.58L2 12V2H12L20.59 10.59C20.9653 10.9653 21.176 11.4743 21.176 12C21.176 12.5257 20.9653 13.0347 20.59 13.41Z" stroke="#999" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M7 7H7.01" stroke="#999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <input type="text" placeholder="Add promo code" />
            </div>
            <button class="btn-apply">Apply</button>
          </div>

          <button class="btn-checkout">
            Go to Checkout
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { cartStore } from '../store/cart.js'

export default {
  name: 'CartView',
  computed: {
    cartItems() {
      return cartStore.items
    },
    subtotal() {
      return cartStore.totalPrice
    },
    discountAmount() {
      // 20% discount as shown in design
      return Math.round(this.subtotal * 0.2)
    },
    deliveryFee() {
      // Free delivery if cart is empty, otherwise $15
      return this.cartItems.length > 0 ? 15 : 0
    },
    total() {
      return this.subtotal - this.discountAmount + this.deliveryFee
    }
  },
  methods: {
    removeItem(id) {
      cartStore.removeItem(id)
    },
    incrementQuantity(id) {
      cartStore.incrementQuantity(id)
    },
    decrementQuantity(id) {
      cartStore.decrementQuantity(id)
    }
  }
}
</script>

<style scoped>
.cart-page {
  padding: 24px 0 80px;
}
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  color: var(--color-gray, #999);
  margin-bottom: 24px;
}
.breadcrumb a {
  color: var(--color-gray, #999);
  text-decoration: none;
}
.breadcrumb .current {
  color: var(--color-black, #000);
}
.page-title {
  font-family: var(--font-display, 'Integral CF', sans-serif);
  font-size: 40px;
  font-weight: 700;
  margin-bottom: 24px;
  text-transform: uppercase;
  color: var(--color-black, #000);
}

.cart-layout {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 20px;
  align-items: start;
}

@media (max-width: 992px) {
  .cart-layout {
    grid-template-columns: 1fr;
  }
}

.cart-items-container {
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 20px;
  padding: 24px;
  background: var(--color-white, #fff);
}

.empty-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 0;
  gap: 16px;
  color: rgba(0,0,0,0.4);
}

.empty-cart h2 {
  font-size: 24px;
  color: var(--color-black);
}

.btn-continue {
  padding: 12px 24px;
  background: var(--color-black);
  color: var(--color-white);
  border-radius: 62px;
  text-decoration: none;
  font-weight: 500;
  margin-top: 16px;
}

.cart-item {
  display: flex;
  gap: 16px;
  padding-bottom: 24px;
  margin-bottom: 24px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.cart-item:last-child {
  padding-bottom: 0;
  margin-bottom: 0;
  border-bottom: none;
}

.item-image {
  width: 124px;
  height: 124px;
  border-radius: 8.6px;
  background: #F0EEED;
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.item-details {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 4px;
}

.item-name {
  font-size: 20px;
  font-weight: 700;
  color: var(--color-black);
  margin: 0;
}

.btn-remove {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.2s;
}

.btn-remove:hover {
  opacity: 0.7;
}

.item-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: auto;
}

.item-meta p {
  margin: 0;
  font-size: 14px;
  color: var(--color-black);
}

.item-meta span {
  color: rgba(0, 0, 0, 0.6);
}

.item-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 16px;
}

.item-price {
  font-size: 24px;
  font-weight: 700;
  color: var(--color-black);
}

.quantity-selector {
  display: flex;
  align-items: center;
  background: #F0EEED;
  border-radius: 62px;
  padding: 12px 20px;
  gap: 20px;
}

.quantity-selector button {
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.quantity-selector span {
  font-size: 14px;
  font-weight: 500;
  min-width: 20px;
  text-align: center;
}

.order-summary {
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 20px;
  padding: 24px;
  background: var(--color-white, #fff);
}

.summary-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--color-black);
  margin-bottom: 24px;
}

.summary-details {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 24px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 20px;
  color: rgba(0, 0, 0, 0.6);
}

.summary-row .amount {
  font-weight: 700;
  color: var(--color-black);
}

.summary-row .discount {
  color: #FF3333;
}

.summary-divider {
  border: none;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  margin: 0;
}

.total-row {
  color: var(--color-black);
}

.total-row .amount {
  font-size: 24px;
}

.promo-code {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  width: 100%;
}

.promo-input-wrapper {
  flex: 1;
  min-width: 0;
  position: relative;
  display: flex;
  align-items: center;
  background: #F0EEED;
  border-radius: 62px;
  padding: 0 16px;
}

.promo-icon {
  margin-right: 12px;
  flex-shrink: 0;
}

.promo-input-wrapper input {
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  padding: 14px 0;
  font-size: 16px;
  color: var(--color-black);
  outline: none;
}

.promo-input-wrapper input::placeholder {
  color: rgba(0, 0, 0, 0.4);
}

.btn-apply {
  flex-shrink: 0;
  background: var(--color-black);
  color: var(--color-white);
  border: none;
  border-radius: 62px;
  padding: 14px 24px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-apply:hover {
  background: #333;
}

.btn-checkout {
  width: 100%;
  background: var(--color-black);
  color: var(--color-white);
  border: none;
  border-radius: 62px;
  padding: 18px;
  font-size: 16px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-checkout:hover {
  background: #333;
  transform: translateY(-2px);
}

@media (max-width: 576px) {
  .order-summary {
    padding: 16px;
  }
  
  .promo-code {
    flex-direction: row;
    gap: 8px;
  }
  
  .promo-input-wrapper {
    padding: 0 12px;
  }
  
  .promo-input-wrapper input {
    font-size: 14px;
    padding: 12px 0;
  }
  
  .btn-apply {
    padding: 12px 20px;
    font-size: 14px;
    flex-shrink: 0;
  }

  .cart-item {
    flex-direction: row;
    gap: 12px;
  }
  
  .item-image {
    width: 100px;
    height: 100px;
  }
  
  .item-name {
    font-size: 16px;
  }
  
  .item-price {
    font-size: 20px;
  }
  
  .quantity-selector {
    padding: 8px 16px;
    gap: 16px;
  }
  
  .summary-row {
    font-size: 16px;
  }
  
  .total-row .amount {
    font-size: 20px;
  }
}
</style>
