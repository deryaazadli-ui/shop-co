<template>
  <div id="shopco-app">
    <TopBanner />
    <NavBar />
    <router-view v-slot="{ Component }">
      <keep-alive>
        <component :is="Component" />
      </keep-alive>
    </router-view>
    <FooterSection />
  </div>
</template>

<script>
import TopBanner from './components/TopBanner.vue'
import NavBar from './components/NavBar.vue'
import FooterSection from './components/FooterSection.vue'

export default {
  name: 'App',
  components: {
    TopBanner,
    NavBar,
    FooterSection
  }
}
</script>
