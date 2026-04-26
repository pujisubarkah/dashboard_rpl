<template>
  <div class="space-y-4 md:space-y-6 mt-6">
    <div class="flex items-center gap-3 justify-between">
      <div class="text-slate-900 dark:text-slate-100 text-sm md:text-md">
        <span class="font-semibold">{{ totalSekolah }}</span> Sekolah
      </div>
      <div class="items-center gap-2 hidden md:flex">
        <button class="p-button p-component" disabled>
          <span class="p-button-icon p-button-icon-right pi pi-angle-double-right" aria-hidden="true"></span>
          <span class="p-button-label">Sandingkan</span>
        </button>
      </div>
      <div class="flex md:hidden items-center gap-2">
        <button class="p-button p-component p-button-sm" disabled>
          <span class="pi pi-angle-right p-button-icon p-button-icon-right"></span>
          <span class="p-button-label">Sandingkan</span>
        </button>
      </div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
      <SchoolCard v-for="item in sekolahList" :key="item.npsn" :school="item" />
    </div>
    <div class="my-6 flex justify-center">
      <button class="p-button p-component" disabled>
        <span class="p-button-label">Pagination Placeholder</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import SchoolCard from './SchoolCard.vue';
const props = defineProps<{
  sekolahList: Array<{
    npsn: string;
    nama: string;
    status: string;
    alamat: string;
    image: string;
  }>;
  totalSekolah: number;
}>();
</script>
