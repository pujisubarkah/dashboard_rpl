<script setup>
import Navbar from '~/components/Navbar.vue'
</script>

<template>
  <div class="bg-gray-50 min-h-screen">
    <Navbar />
    <main>
      <slot />
    </main>
  </div>
</template>

<!-- eslint-disable vue/multi-word-component-names -->
