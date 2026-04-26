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

    <div class="flex items-center justify-center">
      <!-- Ilustrasi peta dunia dari Unsplash, pasti tampil -->
      <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=640&q=80" alt="Ilustrasi Peta Dunia" class="max-w-xs md:max-w-md lg:max-w-lg rounded-xl shadow-lg" />
    </div>
  </section>
</template>
