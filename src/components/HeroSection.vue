<template>
  <section class="hero">
    <div class="container hero-content">
      <div class="hero-text">
        <h1 class="hero-title">FIND CLOTHES THAT MATCHES YOUR STYLE</h1>
        <p class="hero-desc">Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.</p>
        <a href="#new-arrivals" @click.prevent="scrollToProducts" class="btn-shop">Shop Now</a>
        <div class="hero-stats">
          <div class="stat">
            <span class="stat-number">200+</span>
            <span class="stat-label">International Brands</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-number">2,000+</span>
            <span class="stat-label">High-Quality Products</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-number">30,000+</span>
            <span class="stat-label">Happy Customers</span>
          </div>
        </div>
      </div>
      <div class="hero-image">
        <img src="/images/hero.png" alt="Fashion Models" />
        <div class="star star-big">✦</div>
        <div class="star star-small">✦</div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HeroSection',
  methods: {
    scrollToProducts() {
      const el = document.getElementById('new-arrivals')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }
}
</script>

<style scoped>
.hero {
  background-color: var(--color-bg);
  overflow: hidden;
  position: relative;
  height: 663px;
  max-width: 1440px;
  margin: 0 auto;
  width: 100%;
}
.hero-content {
  display: flex;
  align-items: stretch;
  height: 100%;
}
.hero-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 60px 0;
  max-width: 560px;
  position: relative;
  z-index: 10;
}
.hero-title {
  font-family: var(--font-display);
  font-size: 56px;
  font-weight: 900;
  line-height: 1.1;
  color: var(--color-black);
  text-transform: uppercase;
  margin-bottom: 24px;
}
.hero-desc {
  font-size: 16px;
  color: rgba(0,0,0,0.6);
  line-height: 1.6;
  margin-bottom: 32px;
  max-width: 480px;
}
.btn-shop {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--color-black);
  color: var(--color-white);
  padding: 16px 54px;
  border-radius: 62px;
  font-size: 16px;
  font-weight: 500;
  transition: all 0.3s ease;
  width: fit-content;
  margin-bottom: 40px;
}
.btn-shop:hover {
  background: #333;
  transform: translateY(-2px);
  box-shadow: 0 4px 14px rgba(0,0,0,0.25);
}
.hero-stats {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}
.stat {
  display: flex;
  flex-direction: column;
}
.stat-number {
  font-size: 36px;
  font-weight: 700;
  color: var(--color-black);
}
.stat-label {
  font-size: 14px;
  color: rgba(0,0,0,0.6);
}
.stat-divider {
  width: 1px;
  height: 48px;
  background: rgba(0,0,0,0.15);
}
.hero-image {
  flex: 1;
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  max-width: 900px;
  margin-left: 0;
  transform: translateX(-140px);
}
.hero-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: bottom center;
  transform: scale(1.8);
  transform-origin: bottom center;
}
.star {
  position: absolute;
  color: var(--color-black);
  animation: sparkle 2s infinite ease-in-out;
}
.star-big {
  top: 10%;
  right: calc(-5% - 187px);
  font-size: 104px;
}
.star-small {
  top: 40%;
  left: calc(5% + 300px);
  font-size: 56px;
}
@keyframes sparkle {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.85); }
}

@media (max-width: 868px) {
  .hero-content {
    flex-direction: column;
    min-height: auto;
  }
  .hero-text {
    padding: 40px 0 20px;
    max-width: 100%;
    align-items: center;
    text-align: center;
  }
  .hero-title {
    font-size: 36px;
  }
  .hero-desc {
    max-width: 100%;
  }
  .hero-stats {
    justify-content: center;
  }
  .hero-image {
    max-width: 100%;
    height: 400px;
  }
}
@media (max-width: 480px) {
  .hero-title {
    font-size: 28px;
  }
  .hero-stats {
    gap: 12px;
  }
  .stat-number {
    font-size: 24px;
  }
  .stat-divider {
    height: 36px;
  }
}
</style>
