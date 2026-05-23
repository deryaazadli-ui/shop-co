<template>
  <section class="newsletter">
    <div class="container">
      <div class="newsletter-inner">
        <h2 class="newsletter-title">STAY UPTO DATE ABOUT OUR LATEST OFFERS</h2>
        <div class="newsletter-form">
          <div class="input-wrapper">
            <svg class="mail-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M16.667 3.33301H3.33366C2.41699 3.33301 1.67533 4.08301 1.67533 4.99967L1.66699 14.9997C1.66699 15.9163 2.41699 16.6663 3.33366 16.6663H16.667C17.5837 16.6663 18.3337 15.9163 18.3337 14.9997V4.99967C18.3337 4.08301 17.5837 3.33301 16.667 3.33301ZM16.667 6.66634L10.0003 10.833L3.33366 6.66634V4.99967L10.0003 9.16634L16.667 4.99967V6.66634Z" fill="rgba(255,255,255,0.6)"/>
            </svg>
            <input type="email" placeholder="Enter your email address" />
          </div>
          <button class="btn-subscribe">Subscribe to Newsletter</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Newsletter'
}
</script>

<style scoped>
.newsletter {
  padding: 0 0 80px;
}
.newsletter-inner {
  background: var(--color-black);
  border-radius: 20px;
  padding: 40px 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}
.newsletter-title {
  font-family: var(--font-display);
  font-size: 36px;
  font-weight: 700;
  color: var(--color-white);
  max-width: 500px;
  line-height: 1.2;
}
.newsletter-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 320px;
}
.input-wrapper {
  display: flex;
  align-items: center;
  background: rgba(255,255,255,0.1);
  border-radius: 62px;
  padding: 0 16px;
  gap: 8px;
}
.input-wrapper input {
  flex: 1;
  padding: 14px 8px;
  background: transparent;
  color: var(--color-white);
  font-size: 14px;
}
.input-wrapper input::placeholder {
  color: rgba(255,255,255,0.5);
}
.btn-subscribe {
  background: var(--color-white);
  color: var(--color-black);
  padding: 14px 24px;
  border-radius: 62px;
  font-size: 15px;
  font-weight: 500;
  transition: all 0.3s ease;
  width: 100%;
}
.btn-subscribe:hover {
  background: #e0e0e0;
  transform: translateY(-1px);
}

@media (max-width: 868px) {
  .newsletter-inner {
    flex-direction: column;
    text-align: center;
    padding: 32px 24px;
  }
  .newsletter-title {
    font-size: 28px;
    max-width: 100%;
  }
  .newsletter-form {
    min-width: 100%;
    width: 100%;
  }
}
@media (max-width: 480px) {
  .newsletter-title {
    font-size: 22px;
  }
}
</style>
