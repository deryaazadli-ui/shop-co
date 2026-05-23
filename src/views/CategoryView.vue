<template>
  <div class="category-page">
    <div class="container">
      <!-- Breadcrumbs -->
      <nav class="breadcrumbs">
        <router-link to="/">Home</router-link>
        <span class="separator">></span>
        <span class="current">{{ categoryTitle }}</span>
      </nav>

      <div class="category-content">
        <!-- Sidebar -->
        <FilterSidebar class="desktop-sidebar" />

        <!-- Main Content -->
        <div class="products-section">
          <div class="products-header">
            <h1 class="category-title">{{ categoryTitle }}</h1>
            <div class="header-info">
              <span class="product-count">Showing 1-{{ filteredProducts.length }} of {{ filteredProducts.length }} Products</span>
              <div class="sort-by">
                <span>Sort by:</span>
                <select v-model="sortBy">
                  <option value="popular">Most Popular</option>
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          <div class="products-grid">
            <ProductCard 
              v-for="product in filteredProducts" 
              :key="product.id" 
              :product="product" 
            />
          </div>

          <div class="divider"></div>

          <!-- Pagination -->
          <div class="pagination">
            <button class="page-btn prev" disabled>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M15 10H5M5 10L10 5M5 10L10 15" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Previous
            </button>
            <div class="page-numbers">
              <button class="num-btn active">1</button>
              <button class="num-btn">2</button>
              <button class="num-btn">3</button>
              <span class="dots">...</span>
              <button class="num-btn">8</button>
              <button class="num-btn">9</button>
              <button class="num-btn">10</button>
            </div>
            <button class="page-btn next">
              Next
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 10H15M15 10L10 5M15 10L10 15" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <Newsletter />
  </div>
</template>

<script>
import FilterSidebar from '../components/FilterSidebar.vue'
import ProductCard from '../components/ProductCard.vue'
import Newsletter from '../components/Newsletter.vue'
import { products } from '../data/products.js'

export default {
  name: 'CategoryView',
  components: { FilterSidebar, ProductCard, Newsletter },
  data() {
    return {
      sortBy: 'popular'
    }
  },
  computed: {
    categoryTitle() {
      const style = this.$route.params.style || 'Casual'
      return style.charAt(0).toUpperCase() + style.slice(1)
    },
    filteredProducts() {
      // In a real app, we'd filter by style, price, etc.
      // For now, let's just show all or a subset
      return products
    }
  }
}
</script>

<style scoped>
.category-page {
  padding-top: 24px;
}
.breadcrumbs {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
  color: rgba(0,0,0,0.6);
  margin-bottom: 36px;
}
.breadcrumbs a {
  color: inherit;
  transition: color 0.2s;
}
.breadcrumbs a:hover {
  color: var(--color-black);
}
.separator {
  font-size: 14px;
}
.current {
  color: var(--color-black);
}

.category-content {
  display: flex;
  gap: 20px;
  align-items: flex-start;
  margin-bottom: 80px;
}

.products-section {
  flex: 1;
}
.products-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 16px;
}
.category-title {
  font-size: 32px;
  font-weight: 700;
  color: var(--color-black);
}
.header-info {
  display: flex;
  align-items: center;
  gap: 12px;
  color: rgba(0,0,0,0.6);
  font-size: 16px;
}
.sort-by {
  display: flex;
  align-items: center;
  gap: 8px;
}
.sort-by select {
  border: none;
  background: none;
  font-size: 16px;
  font-weight: 600;
  color: var(--color-black);
  cursor: pointer;
  outline: none;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 40px;
}

.divider {
  height: 1px;
  background: rgba(0,0,0,0.1);
  margin-bottom: 24px;
}

.pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.page-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 8px;
  background: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}
.page-btn:hover:not(:disabled) {
  background: var(--color-gray-light);
}
.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.page-numbers {
  display: flex;
  align-items: center;
  gap: 2px;
}
.num-btn {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 500;
  color: rgba(0,0,0,0.6);
  transition: all 0.2s;
}
.num-btn:hover:not(.active) {
  background: var(--color-gray-light);
}
.num-btn.active {
  background: rgba(0,0,0,0.06);
  color: var(--color-black);
}
.dots {
  color: rgba(0,0,0,0.6);
  padding: 0 8px;
}

@media (max-width: 1024px) {
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 868px) {
  .desktop-sidebar {
    display: none;
  }
  .products-header {
    flex-direction: column;
    gap: 16px;
  }
}
@media (max-width: 480px) {
  .products-grid {
    grid-template-columns: repeat(1, 1fr);
  }
  .page-numbers {
    display: none;
  }
}
</style>
