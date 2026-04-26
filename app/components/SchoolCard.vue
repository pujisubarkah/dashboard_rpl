<template>
  <article class="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-gray-900 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
    <div class="relative aspect-16/10 bg-slate-100 dark:bg-white/10">
      <img :src="school.image" :alt="school.nama" class="w-full h-full object-cover" />
    </div>
    <div class="p-4 pt-6">
      <div class="text-sm font-semibold text-orange-600">{{ school.status }}</div>
      <h3 class="mt-1 font-semibold text-slate-900 dark:text-slate-100 leading-snug line-clamp-2">{{ school.nama }}</h3>
      <div class="mt-1 text-sm text-slate-600 dark:text-slate-400">NPSN : {{ school.npsn }}</div>
      <div class="flex gap-2 mt-2">
        <i class="pi pi-map-marker text-slate-400 text-sm"></i>
        <div class="text-xs text-slate-500 dark:text-slate-300 line-clamp-2">{{ school.alamat }}</div>
      </div>
      <div class="mt-4 flex items-center justify-between gap-3">
        <button class="w-full p-button p-component p-button-primary p-button-outlined">
          <span class="p-button-label">Sandingkan</span>
        </button>
        <button class="w-full p-button p-component p-button-primary">
          <span class="p-button-label">Lihat</span>
        </button>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
const props = defineProps<{
  school: {
    npsn: string;
    nama: string;
    status: string;
    alamat: string;
    image: string;
  };
}>();
</script>
