
<script setup>
import Navbar from '~/components/Navbar.vue'
import Footer from '~/components/Footer.vue'
</script>

<template>
  <div class="bg-gray-50 min-h-screen">
    <div class="border-b border-gray-200 dark:border-white/10">
      <Navbar />
    </div>
    <main>
      <slot />
    </main>
    <Footer />
  </div>
</template>

<!-- eslint-disable vue/multi-word-component-names -->
