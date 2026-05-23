<template>
  <section id="new-arrivals" class="new-arrivals">
    <div class="container">
      <h2 class="section-title">NEW ARRIVALS</h2>
      <div class="products-grid">
        <ProductCard v-for="product in products" :key="product.id" :product="product" />
      </div>
      <div class="view-all-wrap">
        <router-link to="/category/casual" class="btn-view-all">View All</router-link>
      </div>
      <div class="section-divider"></div>
    </div>
  </section>
</template>

<script>
import ProductCard from './ProductCard.vue'
import { products } from '../data/products.js'

export default {
  name: 'NewArrivals',
  components: { ProductCard },
  computed: {
    products() {
      return products.slice(0, 4)
    }
  }
}
</script>

<style scoped>
.new-arrivals {
  padding: 72px 0 0;
}
.products-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}
.view-all-wrap {
  text-align: center;
  margin-top: 36px;
}
.btn-view-all {
  display: inline-block;
  padding: 14px 54px;
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 62px;
  font-size: 15px;
  font-weight: 500;
  color: var(--color-black);
  transition: all 0.3s ease;
}
.btn-view-all:hover {
  background: var(--color-black);
  color: var(--color-white);
  border-color: var(--color-black);
}
.section-divider {
  width: 100%;
  height: 1px;
  background: rgba(0,0,0,0.1);
  margin-top: 64px;
}

@media (max-width: 868px) {
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
}
@media (max-width: 480px) {
  .new-arrivals {
    padding: 48px 0 0;
  }
}
</style>
