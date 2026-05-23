<template>
  <aside class="filter-sidebar">
    <div class="filter-header">
      <h3>Filters</h3>
      <button class="icon-btn"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M22 3H2L10 12.46V19L14 21V12.46L22 3Z" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    </div>
    
    <div class="filter-group">
      <div class="filter-options">
        <div class="filter-item" v-for="item in categories" :key="item">
          <span>{{ item }}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18L15 12L9 6" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
      </div>
    </div>

    <div class="divider"></div>

    <div class="filter-group">
      <div class="group-header">
        <h4>Price</h4>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M18 15L12 9L6 15" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
      <div class="price-range">
        <div class="range-slider">
          <div class="slider-track"></div>
          <div class="thumb left" style="left: 20%"></div>
          <div class="thumb right" style="left: 70%"></div>
        </div>
        <div class="price-labels">
          <span>$50</span>
          <span>$200</span>
        </div>
      </div>
    </div>

    <div class="divider"></div>

    <div class="filter-group">
      <div class="group-header">
        <h4>Colors</h4>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M18 15L12 9L6 15" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
      <div class="color-grid">
        <div 
          v-for="color in colors" 
          :key="color" 
          class="color-circle" 
          :style="{ background: color, border: color === '#FFFFFF' ? '1px solid #ddd' : 'none' }"
          :class="{ active: selectedColor === color }"
          @click="selectedColor = color"
        >
          <span v-if="selectedColor === color && color !== '#FFFFFF'" class="check">✓</span>
          <span v-if="selectedColor === color && color === '#FFFFFF'" class="check dark">✓</span>
        </div>
      </div>
    </div>

    <div class="divider"></div>

    <div class="filter-group">
      <div class="group-header">
        <h4>Size</h4>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M18 15L12 9L6 15" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
      <div class="size-grid">
        <button 
          v-for="size in sizes" 
          :key="size" 
          class="size-btn" 
          :class="{ active: selectedSize === size }"
          @click="selectedSize = size"
        >
          {{ size }}
        </button>
      </div>
    </div>

    <div class="divider"></div>

    <div class="filter-group">
      <div class="group-header">
        <h4>Dress Style</h4>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M18 15L12 9L6 15" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
      <div class="filter-options">
        <div class="filter-item" v-for="style in styles" :key="style">
          <span>{{ style }}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18L15 12L9 6" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
      </div>
    </div>

    <button class="btn-apply">Apply Filter</button>
  </aside>
</template>

<script>
export default {
  name: 'FilterSidebar',
  data() {
    return {
      categories: ['T-shirts', 'Shorts', 'Shirts', 'Hoodie', 'Jeans'],
      colors: [
        '#00C12B', '#F50606', '#F5DD06', '#F57906', '#06CAF5', 
        '#063AF5', '#7D06F5', '#F506A4', '#FFFFFF', '#000000'
      ],
      sizes: ['XX-Small', 'X-Small', 'Small', 'Medium', 'Large', 'X-Large', 'XX-Large', '3X-Large', '4X-Large'],
      styles: ['Casual', 'Formal', 'Party', 'Gym'],
      selectedColor: '#7D06F5',
      selectedSize: 'Large'
    }
  }
}
</script>

<style scoped>
.filter-sidebar {
  width: 295px;
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 20px;
  padding: 24px;
  background: white;
  height: fit-content;
}
.filter-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}
.filter-header h3 {
  font-size: 20px;
  font-weight: 700;
}
.icon-btn {
  background: none;
  cursor: pointer;
  opacity: 0.4;
}
.filter-group {
  margin-bottom: 20px;
}
.group-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  cursor: pointer;
}
.group-header h4 {
  font-size: 20px;
  font-weight: 700;
}
.filter-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.filter-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: rgba(0,0,0,0.6);
  font-size: 16px;
  cursor: pointer;
  transition: color 0.2s;
}
.filter-item:hover {
  color: var(--color-black);
}
.divider {
  height: 1px;
  background: rgba(0,0,0,0.1);
  margin: 20px 0;
}
.price-range {
  padding-top: 10px;
}
.range-slider {
  height: 6px;
  background: #f0f0f0;
  border-radius: 3px;
  position: relative;
  margin-bottom: 15px;
}
.slider-track {
  position: absolute;
  height: 100%;
  background: var(--color-black);
  left: 20%;
  right: 30%;
}
.thumb {
  position: absolute;
  top: 50%;
  width: 20px;
  height: 20px;
  background: var(--color-black);
  border-radius: 50%;
  transform: translate(-50%, -50%);
}
.price-labels {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  font-weight: 500;
}
.color-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
}
.color-circle {
  width: 37px;
  height: 37px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.check {
  color: white;
  font-size: 14px;
}
.check.dark {
  color: black;
}
.size-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.size-btn {
  background: #F0F0F0;
  border-radius: 62px;
  padding: 10px 20px;
  font-size: 14px;
  color: rgba(0,0,0,0.6);
  transition: all 0.2s;
}
.size-btn.active {
  background: var(--color-black);
  color: white;
}
.btn-apply {
  width: 100%;
  background: var(--color-black);
  color: white;
  padding: 16px;
  border-radius: 62px;
  font-size: 16px;
  font-weight: 500;
  margin-top: 24px;
  transition: transform 0.2s;
}
.btn-apply:hover {
  transform: translateY(-2px);
}
</style>
