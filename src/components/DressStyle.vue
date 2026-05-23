<template>
  <section class="dress-style">
    <div class="container">
      <div class="dress-style-inner">
        <h2 class="section-title">BROWSE BY DRESS STYLE</h2>
        <div class="style-grid">
          <router-link to="/category/casual" class="style-card casual">
            <img src="/images/casual.png" alt="Casual Style" />
          </router-link>
          <router-link to="/category/formal" class="style-card formal">
            <img src="/images/formal.png" alt="Formal Style" />
          </router-link>
          <router-link to="/category/party" class="style-card party">
            <img src="/images/party.png" alt="Party Style" />
          </router-link>
          <router-link to="/category/gym" class="style-card gym">
            <img src="/images/gym.png" alt="Gym Style" />
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'DressStyle'
}
</script>

<style scoped>
.dress-style {
  padding: 0 0 80px;
}
.dress-style-inner {
  background: var(--color-gray-light);
  border-radius: 40px;
  padding: 64px 60px;
}
.style-grid {
  display: grid;
  grid-template-columns: 1fr 2fr;
  grid-template-rows: auto auto;
  gap: 20px;
}
.style-card {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  min-height: 220px;
  display: block;
  background: var(--color-white);
}
.style-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}
.style-card:hover img {
  transform: scale(1.05);
}
.style-card.formal {
  grid-column: 2;
  grid-row: 1;
}
.style-card.party {
  grid-column: 1 / span 1;
  grid-row: 2;
}
.style-card.party {
  grid-column: 1;
}
.style-card.gym {
  grid-column: 2;
  grid-row: 2;
}

/* Swap layout: first row small-big, second row big-small */
.style-card.casual { grid-column: 1; grid-row: 1; }
.style-card.formal { grid-column: 2; grid-row: 1; }
.style-card.party { grid-column: 1 / span 2; grid-row: 2; }
.style-card.gym { grid-column: 2; grid-row: 2; }

/* Correct asymmetric grid from figma */
.style-grid {
  grid-template-columns: 37% 1fr;
}
.style-card.party {
  grid-column: 1 / 2;
}

@media (max-width: 768px) {
  .dress-style-inner {
    padding: 40px 24px;
    border-radius: 24px;
  }
  .style-grid {
    grid-template-columns: 1fr 1fr;
  }
  .style-card.casual { grid-column: 1; }
  .style-card.formal { grid-column: 2; }
  .style-card.party { grid-column: 1; }
  .style-card.gym { grid-column: 2; }
  .style-label {
    font-size: 22px;
  }
}
@media (max-width: 480px) {
  .style-grid {
    grid-template-columns: 1fr;
  }
  .style-card.casual,
  .style-card.formal,
  .style-card.party,
  .style-card.gym {
    grid-column: 1;
  }
  .style-card {
    min-height: 180px;
  }
}
</style>
