<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <section class="flex items-center justify-between px-12 min-h-screen">
    <div>
      <h1 class="text-5xl font-bold leading-tight">
        RPL Dashboard
      </h1>

      <p class="mt-4 text-gray-600 max-w-md">
        Sistem identifikasi kebutuhan relaksasi berbasis wilayah dengan visualisasi interaktif.
      </p>

      <NuxtLink
        to="/map"
        class="inline-block mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl"
      >
        Mulai Sekarang
      </NuxtLink>
    </div>

    <div>
      <!-- nanti isi ilustrasi -->
      <div class="w-100 h-75 bg-blue-100 rounded-xl"></div>
    </div>
  </section>
</template>
