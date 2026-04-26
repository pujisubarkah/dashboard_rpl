<template>
  <div class="rounded-2xl ring-1 ring-black/5 dark:ring-white/10 bg-white dark:bg-gray-900 p-3 md:p-4 shadow-sm space-y-4 mb-6">
    <form novalidate class="flex items-stretch gap-3">
      <div class="relative flex-1">
        <span class="pi pi-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></span>
        <input
          v-model="keyword"
          placeholder="Cari nama sekolah atau NPSN"
          class="p-inputtext p-component w-full pl-10"
        />
      </div>
      <button type="submit" class="px-4! py-2! p-button p-component">
        <span class="p-button-icon p-button-icon-left pi pi-search" aria-hidden="true"></span>
        <span class="p-button-label">Cari</span>
      </button>
    </form>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-[auto_1fr_1fr_auto_auto] items-center gap-2 md:gap-3">
    <div class="text-slate-900 dark:text-slate-100">Filter:</div>
    <div class="space-y-1">
      <input
        v-model="kabupatenKota"
        placeholder="Cari Kabupaten/Kota min 3 huruf"
        class="w-full"
      />
    </div>
    <div>
      <select v-model="bentukPendidikan" multiple class="w-full">
        <option v-for="item in bentukPendidikanOptions" :key="item" :value="item">{{ item }}</option>
      </select>
    </div>
    <div class="flex gap-2">
      <button
        v-for="status in statusOptions"
        :key="status.value"
        :class="['p-togglebutton', { 'p-togglebutton-checked': statusSekolah === status.value }]"
        @click.prevent="statusSekolah = status.value"
        type="button"
      >
        <span class="p-togglebutton-label">{{ status.label }}</span>
      </button>
    </div>
    <button type="button" class="md:w-[unset] px-4! py-2! p-button p-component p-button-outlined" @click="resetFilter">
      <span class="p-button-icon p-button-icon-left pi pi-refresh" aria-hidden="true"></span>
      <span class="p-button-label">Reset</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
const keyword = ref('');
const kabupatenKota = ref('');
const bentukPendidikan = ref<string[]>([]);
const bentukPendidikanOptions = ref([
  'SD', 'SMP', 'SMA', 'SMK', 'PKBM', 'SLB',
]);
const statusSekolah = ref('all');
const statusOptions = [
  { label: 'Semua', value: 'all' },
  { label: 'Negeri', value: 'negeri' },
  { label: 'Swasta', value: 'swasta' },
];
function resetFilter() {
  keyword.value = '';
  kabupatenKota.value = '';
  bentukPendidikan.value = [];
  statusSekolah.value = 'all';
}
</script>
