<template>
  <div class="top-banner">
    <div class="container banner-content">
      <p>Sign up and get 20% off to your first order. <a href="#" class="signup-link">Sign Up Now</a></p>
      <button class="close-btn" @click="closeBanner" aria-label="Close banner">✕</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TopBanner',
  methods: {
    closeBanner() {
      this.$el.style.display = 'none'
    }
  }
}
</script>

<style scoped>
.top-banner {
  background-color: var(--color-black);
  color: var(--color-white);
  padding: 10px 0;
  font-size: 14px;
  text-align: center;
  position: relative;
}
.banner-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
.banner-content p {
  margin: 0;
}
.signup-link {
  color: var(--color-white);
  text-decoration: underline;
  font-weight: 600;
}
.signup-link:hover {
  opacity: 0.8;
}
.close-btn {
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  color: var(--color-white);
  font-size: 16px;
  padding: 4px 8px;
}
.close-btn:hover {
  opacity: 0.7;
}

@media (max-width: 768px) {
  .top-banner {
    font-size: 12px;
    padding: 8px 0;
  }
}
</style>
