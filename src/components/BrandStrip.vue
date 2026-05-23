<template>
  <section class="brands">
    <div class="container brands-content">
      <div class="brand-item" v-for="brand in brands" :key="brand.name">
        <span class="brand-name" :style="{ fontFamily: brand.font, fontSize: brand.size, fontWeight: brand.weight, letterSpacing: brand.spacing || '0' }">{{ brand.name }}</span>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'BrandStrip',
  data() {
    return {
      brands: [
        { name: 'VERSACE', font: "'Times New Roman', serif", size: '29px', weight: '700', spacing: '3px' },
        { name: 'ZARA', font: "'Times New Roman', serif", size: '30px', weight: '700', spacing: '4px' },
        { name: 'GUCCI', font: "'Times New Roman', serif", size: '29px', weight: '700', spacing: '3px' },
        { name: 'PRADA', font: "'Times New Roman', serif", size: '32px', weight: '700', spacing: '3px' },
        { name: 'Calvin Klein', font: "'Times New Roman', serif", size: '26px', weight: '700', spacing: '1px' }
      ]
    }
  }
}
</script>

<style scoped>
.brands {
  background: var(--color-black);
  padding: 24px 0;
  overflow: hidden;
}
.brands-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
}
.brand-item {
  flex-shrink: 0;
}
.brand-name {
  color: var(--color-white);
  display: inline-block;
  transition: opacity 0.2s;
}
.brand-name:hover {
  opacity: 0.7;
}

@media (max-width: 768px) {
  .brands-content {
    justify-content: center;
    gap: 24px 32px;
  }
  .brand-name {
    font-size: 20px !important;
  }
}
</style>
