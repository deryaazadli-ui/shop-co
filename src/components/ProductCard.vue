<template>
  <router-link :to="'/product/' + product.id" class="product-card-link">
    <div class="product-card" @mouseenter="hovered = true" @mouseleave="hovered = false">
      <div class="product-image" :class="{ hovered }">
        <img :src="product.image" :alt="product.name" />
      </div>
      <div class="product-info">
        <h3 class="product-name">{{ product.name }}</h3>
        <div class="product-rating">
          <div class="stars-row">
            <span v-for="i in 5" :key="i" class="star-icon" :class="{ filled: i <= Math.floor(product.rating), half: i === Math.ceil(product.rating) && product.rating % 1 !== 0 }">★</span>
          </div>
          <span class="rating-text">{{ product.rating }}/5</span>
        </div>
        <div class="product-price">
          <span class="current-price">${{ product.price }}</span>
          <span v-if="product.originalPrice" class="original-price">${{ product.originalPrice }}</span>
          <span v-if="product.discount" class="discount-badge">-{{ product.discount }}%</span>
        </div>
      </div>
    </div>
  </router-link>
</template>

<script>
export default {
  name: 'ProductCard',
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      hovered: false
    }
  }
}
</script>

<style scoped>
.product-card-link {
  text-decoration: none;
  color: inherit;
  display: block;
}
.product-card {
  cursor: pointer;
  transition: transform 0.3s ease;
}
.product-card:hover {
  transform: translateY(-4px);
}
.product-image {
  width: 100%;
  aspect-ratio: 1 / 1.15;
  border-radius: 20px;
  overflow: hidden;
  background: var(--color-gray-light);
  margin-bottom: 12px;
  position: relative;
}
.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}
.product-image.hovered img {
  transform: scale(1.08);
}
.product-info {
  padding: 0 4px;
}
.product-name {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-black);
  margin-bottom: 6px;
  line-height: 1.3;
}
.product-rating {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.stars-row {
  display: flex;
  gap: 2px;
}
.star-icon {
  color: #d1d1d1;
  font-size: 16px;
  line-height: 1;
}
.star-icon.filled {
  color: var(--color-yellow);
}
.star-icon.half {
  color: var(--color-yellow);
  opacity: 0.6;
}
.rating-text {
  font-size: 13px;
  color: rgba(0,0,0,0.6);
}
.product-price {
  display: flex;
  align-items: center;
  gap: 10px;
}
.current-price {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-black);
}
.original-price {
  font-size: 22px;
  font-weight: 700;
  color: rgba(0,0,0,0.3);
  text-decoration: line-through;
}
.discount-badge {
  background: rgba(255, 51, 51, 0.1);
  color: var(--color-red);
  font-size: 12px;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 62px;
}

@media (max-width: 480px) {
  .product-name {
    font-size: 14px;
  }
  .current-price, .original-price {
    font-size: 18px;
  }
}
</style>
