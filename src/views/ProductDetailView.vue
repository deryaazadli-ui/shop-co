<template>
  <main class="product-detail-page">
    <!-- Breadcrumb -->
    <div class="container">
      <nav class="breadcrumb">
        <router-link to="/">Home</router-link>
        <span class="sep">&gt;</span>
        <router-link to="/category/shop">Shop</router-link>
        <span class="sep">&gt;</span>
        <router-link to="/category/men">Men</router-link>
        <span class="sep">&gt;</span>
        <span class="current">T-shirts</span>
      </nav>
    </div>

    <!-- Product Section -->
    <section class="product-section">
      <div class="container product-layout">
        <!-- Image Gallery -->
        <div class="product-gallery">
          <div class="thumbnails">
            <div
              v-for="(img, idx) in productImages"
              :key="idx"
              class="thumb"
              :class="{ active: selectedImage === idx }"
              @click="selectedImage = idx"
            >
              <img :src="img" alt="Product thumbnail" :style="colorFilter" />
            </div>
          </div>
          <div class="main-image">
            <img v-if="productImages.length > 0" :src="productImages[selectedImage]" :alt="product?.name" :style="colorFilter" />
          </div>
        </div>

        <!-- Product Info -->
        <div class="product-info">
          <h1 class="product-title">{{ product?.name || 'ONE LIFE GRAPHIC T-SHIRT' }}</h1>
          <div class="product-rating-row">
            <div class="stars-row">
              <span v-for="i in 5" :key="'f'+i" class="star" :class="{ filled: i <= Math.floor(product?.rating || 4.5), half: i === Math.ceil(product?.rating || 4.5) && (product?.rating || 4.5) % 1 !== 0 }">★</span>
            </div>
            <span class="rating-text">{{ product?.rating || 4.5 }}/5</span>
          </div>
          <div class="product-price-row">
            <span class="price-current">${{ product?.price || 260 }}</span>
            <span v-if="product?.originalPrice" class="price-original">${{ product.originalPrice }}</span>
            <span v-if="product?.discount" class="discount-badge">-{{ product.discount }}%</span>
          </div>
          <p class="product-desc">{{ product?.description || 'This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.' }}</p>

          <div class="divider"></div>

          <!-- Colors -->
          <div class="option-group">
            <span class="option-label">Select Colors</span>
            <div class="color-options">
              <button
                v-for="(color, idx) in colors"
                :key="idx"
                class="color-btn"
                :class="{ active: selectedColor === idx }"
                :style="{ background: color }"
                @click="selectedColor = idx"
              >
                <svg v-if="selectedColor === idx" width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M11.6667 3.5L5.25 9.91667L2.33333 7" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </button>
            </div>
          </div>

          <div class="divider"></div>

          <!-- Sizes -->
          <div class="option-group">
            <span class="option-label">Choose Size</span>
            <div class="size-options">
              <button
                v-for="(size, idx) in sizes"
                :key="idx"
                class="size-btn"
                :class="{ active: selectedSize === idx }"
                @click="selectedSize = idx"
              >{{ size }}</button>
            </div>
          </div>

          <div class="divider"></div>

          <!-- Quantity & Add to Cart -->
          <div class="cart-row">
            <div class="quantity-selector">
              <button class="qty-btn" @click="quantity > 1 ? quantity-- : null">
                <svg width="20" height="2" viewBox="0 0 20 2" fill="none"><path d="M1 1H19" stroke="black" stroke-width="1.5" stroke-linecap="round"/></svg>
              </button>
              <span class="qty-value">{{ quantity }}</span>
              <button class="qty-btn" @click="quantity++">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 1V19M1 10H19" stroke="black" stroke-width="1.5" stroke-linecap="round"/></svg>
              </button>
            </div>
            <button class="btn-add-cart" @click="addToCart">Add to Cart</button>
          </div>

          <!-- Toast notification -->
          <transition name="toast">
            <div v-if="showToast" class="cart-toast">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M16.667 5L7.5 14.167L3.333 10" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <span>{{ toastMessage }}</span>
            </div>
          </transition>
        </div>
      </div>
    </section>

    <!-- Tabs Section -->
    <section class="tabs-section">
      <div class="container">
        <div class="tabs-header">
          <button
            v-for="(tab, idx) in tabs"
            :key="idx"
            class="tab-btn"
            :class="{ active: activeTab === idx }"
            @click="activeTab = idx"
          >{{ tab }}</button>
        </div>

        <!-- Rating & Reviews Tab Content -->
        <div v-if="activeTab === 1" class="tab-content">
          <div class="reviews-header">
            <h3 class="reviews-title">All Reviews <span class="reviews-count">(451)</span></h3>
            <div class="reviews-actions">
              <button class="filter-btn">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 10H15M2.5 5H17.5M7.5 15H12.5" stroke="black" stroke-width="1.5" stroke-linecap="round"/></svg>
              </button>
              <select class="sort-select">
                <option>Latest</option>
                <option>Oldest</option>
                <option>Highest</option>
              </select>
              <button class="btn-write-review">Write a Review</button>
            </div>
          </div>

          <div class="reviews-grid">
            <div v-for="review in reviews" :key="review.id" class="review-card">
              <div class="review-top">
                <div class="review-stars">
                  <span v-for="i in 5" :key="i" class="star" :class="{ filled: i <= review.rating }">★</span>
                </div>
                <button class="review-menu">•••</button>
              </div>
              <div class="review-author">
                {{ review.name }} <span class="verified-badge">✓</span>
              </div>
              <p class="review-text">"{{ review.text }}"</p>
              <span class="review-date">Posted on {{ review.date }}</span>
            </div>
          </div>

          <div class="reviews-footer">
            <button class="btn-load-more">Load More Reviews</button>
          </div>
        </div>
      </div>
    </section>

    <!-- You Might Also Like -->
    <section class="also-like-section">
      <div class="container">
        <h2 class="section-title">YOU MIGHT ALSO LIKE</h2>
        <div class="also-like-grid">
          <div v-for="product in relatedProducts" :key="product.id" class="product-card-wrapper">
            <ProductCard :product="product" />
          </div>
        </div>
      </div>
    </section>

    <Newsletter />
  </main>
</template>

<script>
import ProductCard from '../components/ProductCard.vue'
import Newsletter from '../components/Newsletter.vue'
import { cartStore } from '../store/cart.js'
import { products } from '../data/products.js'
import poloContrast from '../assets/images/polo-contrast.png'
import gradientTshirt from '../assets/images/gradient-tshirt.png'
import poloTipping from '../assets/images/polo-tipping.png'

export default {
  name: 'ProductDetailView',
  components: { ProductCard, Newsletter },
  data() {
    return {
      product: null,
      selectedImage: 0,
      selectedColor: 0,
      selectedSize: 2,
      quantity: 1,
      showToast: false,
      toastMessage: '',
      activeTab: 1,
      productImages: [],
      colors: [],
      colorFilters: [
        'none',
        'hue-rotate(75deg) saturate(1.3)',
        'hue-rotate(180deg) saturate(1.2) brightness(0.85)'
      ],
      sizes: ['Small', 'Medium', 'Large', 'X-Large'],
      tabs: ['Product Details', 'Rating & Reviews', 'FAQs'],
      reviews: [
        { id: 1, name: 'Samantha D.', rating: 4, text: 'I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It\'s become my favorite go-to shirt.', date: 'August 14, 2023' },
        { id: 2, name: 'Alex M.', rating: 4, text: 'The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I\'m quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me.', date: 'August 15, 2023' },
        { id: 3, name: 'Ethan R.', rating: 4, text: 'This t-shirt is a must-have for anyone who appreciates good design. The minimalist yet stylish pattern caught my eye, and the fit is perfect. I can see the designer\'s touch in every aspect of this shirt.', date: 'August 16, 2023' },
        { id: 4, name: 'Olivia P.', rating: 4, text: 'As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. It\'s evident that the designer poured their creativity into making this t-shirt stand out.', date: 'August 17, 2023' }
      ],
      relatedProducts: [
        { id: 1, name: 'Polo with Contrast Trims', image: poloContrast, price: 212, originalPrice: 242, discount: 20, rating: 4.0 },
        { id: 2, name: 'Gradient Graphic T-shirt', image: gradientTshirt, price: 145, rating: 3.5 },
        { id: 3, name: 'Polo with Tipping Details', image: poloTipping, price: 180, rating: 4.5 },
        { id: 4, name: 'Black Striped T-shirt', image: poloContrast, price: 120, originalPrice: 160, discount: 30, rating: 5.0 }
      ]
    }
  },
  computed: {
    colorFilter() {
      if (!this.colors || this.colors.length === 0) return {}
      const hex = this.colors[this.selectedColor]
      if (!hex) return {}
      
      let filterString = 'none'
      
      switch (hex.toUpperCase()) {
        case '#000000':
        case '#282A2C':
          filterString = 'brightness(0.35) contrast(1.2) grayscale(1)'
          break
        case '#FFFFFF':
          filterString = 'brightness(1.15) contrast(0.95) grayscale(1)'
          break
        case '#FF3333':
          filterString = 'hue-rotate(-15deg) saturate(2.5) sepia(0.1)'
          break
        case '#D66632':
          filterString = 'hue-rotate(15deg) saturate(2) sepia(0.2) brightness(0.9)'
          break
        case '#F28F27':
          filterString = 'hue-rotate(35deg) saturate(2.5) brightness(1.05)'
          break
        case '#3A4D6B':
        case '#49719E':
          filterString = 'hue-rotate(185deg) saturate(1.8) brightness(0.85)'
          break
        case '#314F4A':
          filterString = 'hue-rotate(120deg) saturate(0.7) brightness(0.6)'
          break
        case '#808080':
          filterString = 'grayscale(1) brightness(0.85)'
          break
        case '#FFC633':
          filterString = 'hue-rotate(55deg) saturate(2.5) brightness(1.1)'
          break
        case '#01AB31':
          filterString = 'hue-rotate(90deg) saturate(1.8) brightness(0.85)'
          break
        default:
          filterString = 'none'
      }
      
      return { 
        filter: filterString,
        transition: 'filter 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
      }
    },
    cartCount() {
      return cartStore.totalItems
    }
  },
  watch: {
    '$route.params.id': {
      immediate: true,
      handler(newId) {
        if (newId) {
          const found = products.find(p => p.id === parseInt(newId))
          if (found) {
            this.product = found
            this.productImages = found.images || [found.image]
            this.colors = found.colors || ['#4F4631', '#314F4A', '#31344F']
            this.sizes = found.sizes || ['Small', 'Medium', 'Large', 'X-Large']
            this.selectedImage = 0
            this.selectedColor = 0
            this.selectedSize = 2
            this.quantity = 1
          }
        }
      }
    },
    selectedColor(val) { localStorage.setItem(`shopco_product_color_${this.$route.params.id}`, val) },
    selectedSize(val) { localStorage.setItem(`shopco_product_size_${this.$route.params.id}`, val) },
    quantity(val) { localStorage.setItem(`shopco_product_qty_${this.$route.params.id}`, val) },
    activeTab(val) { localStorage.setItem(`shopco_product_tab_${this.$route.params.id}`, val) }
  },
  created() {
    const id = this.$route.params.id || ''
    const color = localStorage.getItem(`shopco_product_color_${id}`)
    if (color) this.selectedColor = parseInt(color)
    
    const size = localStorage.getItem(`shopco_product_size_${id}`)
    if (size) this.selectedSize = parseInt(size)
    
    const qty = localStorage.getItem(`shopco_product_qty_${id}`)
    if (qty) this.quantity = parseInt(qty)
    
    const tab = localStorage.getItem(`shopco_product_tab_${id}`)
    if (tab) this.activeTab = parseInt(tab)
  },
  methods: {
    addToCart() {
      const colorNames = {
        '#000000': 'Black',
        '#FFFFFF': 'White',
        '#FF3333': 'Red',
        '#F28F27': 'Orange',
        '#3A4D6B': 'Blue',
        '#808080': 'Gray',
        '#FFC633': 'Yellow',
        '#01AB31': 'Green',
        '#314F4A': 'Dark Green',
        '#4F4631': 'Brown',
        '#31344F': 'Navy',
        '#D66632': 'Rust',
        '#49719E': 'Light Blue',
        '#282A2C': 'Charcoal'
      }
      
      const hex = this.colors[this.selectedColor]
      const colorName = colorNames[hex] || `Color ${this.selectedColor + 1}`

      cartStore.addItem({
        name: this.product?.name || 'ONE LIFE GRAPHIC T-SHIRT',
        price: this.product?.price || 260,
        size: this.sizes[this.selectedSize],
        color: colorName,
        colorHex: hex,
        quantity: this.quantity,
        image: this.productImages[0]
      })
      this.toastMessage = `${this.quantity}x ${this.sizes[this.selectedSize]} (${colorName}) added to cart!`
      this.showToast = true
      setTimeout(() => { this.showToast = false }, 2500)
    }
  }
}
</script>

<style scoped>
/* Breadcrumb */
.breadcrumb {
  padding: 24px 0;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: rgba(0,0,0,0.6);
}
.breadcrumb a { transition: opacity 0.2s; }
.breadcrumb a:hover { opacity: 0.6; }
.breadcrumb .sep { color: rgba(0,0,0,0.3); }
.breadcrumb .current { color: var(--color-black); font-weight: 500; }

/* Product Layout */
.product-layout {
  display: flex;
  gap: 40px;
  padding-bottom: 40px;
}

/* Gallery */
.product-gallery {
  display: flex;
  gap: 14px;
  flex: 1;
  max-width: 560px;
}
.thumbnails {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.thumb {
  width: 76px;
  height: 80px;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid transparent;
  cursor: pointer;
  transition: border-color 0.2s;
  background: var(--color-gray-light);
}
.thumb.active { border-color: var(--color-black); }
.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.main-image {
  flex: 1;
  border-radius: 20px;
  overflow: hidden;
  background: var(--color-gray-light);
  aspect-ratio: 1/1.1;
}
.main-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Product Info */
.product-info {
  flex: 1;
  max-width: 520px;
}
.product-title {
  font-family: var(--font-display);
  font-size: 36px;
  font-weight: 700;
  color: var(--color-black);
  line-height: 1.2;
  margin-bottom: 12px;
  text-transform: uppercase;
}
.product-rating-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}
.stars-row { display: flex; gap: 2px; }
.star { color: #d1d1d1; font-size: 20px; line-height: 1; }
.star.filled { color: var(--color-yellow); }
.star.half { color: var(--color-yellow); opacity: 0.7; }
.rating-text { font-size: 14px; color: rgba(0,0,0,0.6); }
.product-price-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}
.price-current { font-size: 28px; font-weight: 700; color: var(--color-black); }
.price-original { font-size: 28px; font-weight: 700; color: rgba(0,0,0,0.3); text-decoration: line-through; }
.discount-badge {
  background: rgba(255,51,51,0.1);
  color: var(--color-red);
  font-size: 12px;
  font-weight: 600;
  padding: 4px 14px;
  border-radius: 62px;
}
.product-desc {
  font-size: 14px;
  color: rgba(0,0,0,0.6);
  line-height: 1.7;
  margin-bottom: 16px;
}
.divider {
  height: 1px;
  background: rgba(0,0,0,0.1);
  margin: 16px 0;
}

/* Color Options */
.option-label {
  display: block;
  font-size: 14px;
  color: rgba(0,0,0,0.6);
  margin-bottom: 12px;
}
.color-options { display: flex; gap: 12px; }
.color-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
}
.color-btn:hover { transform: scale(1.1); }

/* Size Options */
.size-options { display: flex; gap: 10px; flex-wrap: wrap; }
.size-btn {
  padding: 10px 24px;
  border-radius: 62px;
  background: var(--color-gray-light);
  font-size: 14px;
  color: rgba(0,0,0,0.6);
  transition: all 0.2s;
}
.size-btn.active {
  background: var(--color-black);
  color: var(--color-white);
}
.size-btn:hover:not(.active) { background: #e0e0e0; }

/* Quantity & Cart */
.cart-row { display: flex; gap: 16px; align-items: center; }
.quantity-selector {
  display: flex;
  align-items: center;
  background: var(--color-gray-light);
  border-radius: 62px;
  padding: 4px 8px;
  gap: 16px;
}
.qty-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: none;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}
.qty-btn:hover { background: rgba(0,0,0,0.05); }
.qty-value { font-size: 16px; font-weight: 600; min-width: 20px; text-align: center; }
.btn-add-cart {
  flex: 1;
  background: var(--color-black);
  color: var(--color-white);
  padding: 16px 32px;
  border-radius: 62px;
  font-size: 15px;
  font-weight: 500;
  transition: all 0.3s;
}
.btn-add-cart:hover {
  background: #333;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

/* Tabs */
.tabs-section { border-top: 1px solid rgba(0,0,0,0.1); }
.tabs-header {
  display: flex;
  border-bottom: 1px solid rgba(0,0,0,0.1);
}
.tab-btn {
  flex: 1;
  padding: 18px 24px;
  font-size: 15px;
  background: none;
  color: rgba(0,0,0,0.5);
  transition: all 0.2s;
  border-bottom: 2px solid transparent;
}
.tab-btn.active {
  color: var(--color-black);
  font-weight: 600;
  border-bottom-color: var(--color-black);
}
.tab-btn:hover:not(.active) { color: var(--color-black); }
.tab-content { padding: 32px 0; }

/* Reviews */
.reviews-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
}
.reviews-title { font-size: 22px; font-weight: 700; color: var(--color-black); }
.reviews-count { font-weight: 400; color: rgba(0,0,0,0.5); }
.reviews-actions { display: flex; align-items: center; gap: 10px; }
.filter-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--color-gray-light);
  display: flex;
  align-items: center;
  justify-content: center;
}
.sort-select {
  padding: 10px 16px;
  border-radius: 62px;
  background: var(--color-gray-light);
  border: none;
  font-size: 14px;
  font-family: var(--font-body);
  cursor: pointer;
}
.btn-write-review {
  padding: 10px 20px;
  border-radius: 62px;
  background: var(--color-black);
  color: var(--color-white);
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
}
.btn-write-review:hover { background: #333; }
.reviews-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
.review-card {
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 20px;
  padding: 24px 28px;
}
.review-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.review-stars { display: flex; gap: 2px; }
.review-menu {
  background: none;
  font-size: 18px;
  color: rgba(0,0,0,0.4);
  letter-spacing: 2px;
}
.review-author {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-black);
  margin-bottom: 8px;
}
.verified-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--color-green);
  color: white;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  font-size: 11px;
  margin-left: 4px;
  vertical-align: middle;
}
.review-text {
  font-size: 14px;
  color: rgba(0,0,0,0.6);
  line-height: 1.7;
  margin-bottom: 16px;
}
.review-date { font-size: 13px; color: rgba(0,0,0,0.4); font-weight: 500; }
.reviews-footer { text-align: center; margin-top: 28px; }
.btn-load-more {
  padding: 14px 48px;
  border-radius: 62px;
  border: 1px solid rgba(0,0,0,0.15);
  background: none;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
}
.btn-load-more:hover { background: var(--color-gray-light); }

/* You Might Also Like */
.also-like-section { padding: 48px 0; }
.also-like-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

/* Responsive */
@media (max-width: 868px) {
  .product-layout { flex-direction: column; }
  .product-gallery { max-width: 100%; }
  .product-info { max-width: 100%; }
  .reviews-grid { grid-template-columns: 1fr; }
  .also-like-grid { grid-template-columns: repeat(2, 1fr); }
  .reviews-header { flex-direction: column; align-items: flex-start; gap: 16px; }
}
@media (max-width: 480px) {
  .product-gallery { flex-direction: column-reverse; }
  .thumbnails { flex-direction: row; }
  .thumb { width: 60px; height: 60px; }
  .product-title { font-size: 24px; }
  .price-current, .price-original { font-size: 22px; }
  .cart-row { flex-direction: column; }
  .btn-add-cart { width: 100%; }
  .tabs-header { overflow-x: auto; }
  .tab-btn { white-space: nowrap; font-size: 13px; padding: 14px 16px; }
  .also-like-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
}

/* Cart Toast */
.cart-toast {
  position: fixed;
  bottom: 32px;
  right: 32px;
  background: var(--color-black);
  color: var(--color-white);
  padding: 16px 24px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 500;
  box-shadow: 0 8px 32px rgba(0,0,0,0.25);
  z-index: 1000;
}
.toast-enter-active { animation: toastIn 0.4s ease; }
.toast-leave-active { animation: toastOut 0.3s ease; }
@keyframes toastIn {
  from { opacity: 0; transform: translateY(20px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes toastOut {
  from { opacity: 1; transform: translateY(0) scale(1); }
  to { opacity: 0; transform: translateY(20px) scale(0.95); }
}
</style>
