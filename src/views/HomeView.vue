<template>
  <main>
    <HeroSection />
    <BrandStrip />
    <NewArrivals />
    <TopSelling />
    <DressStyle />
    <Testimonials />
    <Newsletter />
  </main>
</template>

<script>
import HeroSection from '../components/HeroSection.vue'
import BrandStrip from '../components/BrandStrip.vue'
import NewArrivals from '../components/NewArrivals.vue'
import TopSelling from '../components/TopSelling.vue'
import DressStyle from '../components/DressStyle.vue'
import Testimonials from '../components/Testimonials.vue'
import Newsletter from '../components/Newsletter.vue'

export default {
  name: 'HomeView',
  components: {
    HeroSection,
    BrandStrip,
    NewArrivals,
    TopSelling,
    DressStyle,
    Testimonials,
    Newsletter
  }
}
</script>
