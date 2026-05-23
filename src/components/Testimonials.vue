<template>
  <section class="testimonials">
    <div class="container">
      <div class="testimonials-header">
        <h2 class="section-title" style="text-align:left;margin-bottom:0;">OUR HAPPY CUSTOMERS</h2>
        <div class="nav-arrows">
          <button class="arrow-btn" @click="prev" aria-label="Previous">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M15 10H5M5 10L10 5M5 10L10 15" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <button class="arrow-btn" @click="next" aria-label="Next">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 10H15M15 10L10 5M15 10L10 15" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>
      </div>
      <div class="carousel-wrapper">
        <div class="carousel-track" :style="{ transform: `translateX(-${currentIndex * cardShift}px)` }">
          <div class="review-card" v-for="review in reviews" :key="review.id">
            <div class="review-stars">
              <span v-for="i in 5" :key="i" class="star-filled">★</span>
            </div>
            <div class="review-author">
              {{ review.name }} <span class="verified">✓</span>
            </div>
            <p class="review-text">{{ review.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Testimonials',
  data() {
    return {
      currentIndex: 0,
      cardShift: 410,
      reviews: [
        {
          id: 1,
          name: 'Sarah M.',
          text: '"I\'m blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I\'ve bought has exceeded my expectations."'
        },
        {
          id: 2,
          name: 'Alex K.',
          text: '"Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions."'
        },
        {
          id: 3,
          name: 'James L.',
          text: '"As someone who\'s always on the lookout for unique fashion pieces, I\'m thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends."'
        },
        {
          id: 4,
          name: 'Moai N.',
          text: '"Shop.co has completely transformed my wardrobe. The quality is exceptional and the styles are always ahead of the curve. I couldn\'t be happier with my purchases!"'
        },
        {
          id: 5,
          name: 'Linda R.',
          text: '"The customer service at Shop.co is outstanding. They helped me find the perfect outfit for every occasion. The delivery is always prompt and the packaging is beautiful."'
        }
      ]
    }
  },
  mounted() {
    this.updateCardShift()
    window.addEventListener('resize', this.updateCardShift)
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.updateCardShift)
  },
  methods: {
    updateCardShift() {
      if (window.innerWidth < 480) {
        this.cardShift = window.innerWidth - 40
      } else if (window.innerWidth < 868) {
        this.cardShift = 340
      } else {
        this.cardShift = 410
      }
    },
    next() {
      if (this.currentIndex < this.reviews.length - 1) {
        this.currentIndex++
      }
    },
    prev() {
      if (this.currentIndex > 0) {
        this.currentIndex--
      }
    }
  }
}
</script>

<style scoped>
.testimonials {
  padding: 64px 0 80px;
}
.testimonials-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 40px;
}
.nav-arrows {
  display: flex;
  gap: 12px;
}
.arrow-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: none;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}
.arrow-btn:hover {
  background: var(--color-gray-light);
}
.carousel-wrapper {
  overflow: hidden;
}
.carousel-track {
  display: flex;
  gap: 20px;
  transition: transform 0.4s ease;
}
.review-card {
  min-width: 390px;
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 20px;
  padding: 28px 32px;
  flex-shrink: 0;
}
.review-stars {
  display: flex;
  gap: 2px;
  margin-bottom: 12px;
}
.star-filled {
  color: var(--color-yellow);
  font-size: 20px;
}
.review-author {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-black);
  margin-bottom: 10px;
}
.verified {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #01AB31;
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
}

@media (max-width: 868px) {
  .review-card {
    min-width: 320px;
    padding: 24px;
  }
}
@media (max-width: 480px) {
  .review-card {
    min-width: calc(100vw - 40px);
  }
  .testimonials-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
}
</style>
