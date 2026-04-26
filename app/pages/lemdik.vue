<template>
  <section class="py-4">
    <div class="container mx-auto px-4 xl:px-0 space-y-8 md:space-y-10">
      <SchoolFilterSearch />
      <SchoolCardsGrid :sekolahList="sekolahList" :totalSekolah="sekolahList.length" />
    </div>
  </section>
</template>

<script setup lang="ts">
import SchoolFilterSearch from '~/components/SchoolFilterSearch.vue';
import SchoolCardsGrid from '~/components/SchoolCardsGrid.vue';

const sekolahList = [
  {
    npsn: 'P9999999',
    nama: 'PKBM SUKAMAJU MANDIRI',
    status: 'Swasta',
    alamat: 'Perum. Griya PMI Asri Blok B4 No.5A Rt. 002 Rw. 014 Kec. Klapanunggal Cikahuripan Kec. Klapanunggal Kab. Bogor Prov. Jawa Barat',
    image: 'https://file.data.kemendikdasmen.go.id/sekolahkita/P9/P999/P9999999-2.jpg',
  },
  {
    npsn: 'P9999998',
    nama: 'PKBM BELAJAR MANDIRI',
    status: 'Swasta',
    alamat: 'Jln. Poros Desa Bahu  Kec. Taliabu Selatan Kab. Pulau Taliabu Prov. Maluku Utara',
    image: 'https://file.data.kemendikdasmen.go.id/sekolahkita/P9/P999/P9999998-2.jpg',
  },
  // Tambahkan data dummy lain sesuai kebutuhan
];
</script>

<style scoped>
/* Tambahkan style tambahan jika diperlukan */
</style>
