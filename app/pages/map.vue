<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { computed } from 'vue'
import { useAssessmentStore } from '~/stores/useAssessment'
import {
  IconUser,
  IconMail,
  IconId,
  IconPhone,
  IconMapPin,
  IconBriefcase,
  IconUserStar,
  IconUsers,
  IconUserCircle,
  IconCalendarEvent,
} from '@tabler/icons-vue'

const store = useAssessmentStore()

// Data tabel dinamis: menyesuaikan currentLevel (provinsi/kabkot/lembaga)
const tableConfig = computed(() => {
  if (store.currentLevel === 'provinsi') {
    return {
      columns: [
        { key: 'no', label: 'No', align: 'left' },
        { key: 'nama', label: 'Provinsi', align: 'left' },
        { key: 'jpt_utama', label: 'JPTU', align: 'right' },
        { key: 'jpt_pratama', label: 'JPTP', align: 'right' },
        { key: 'ja', label: 'JA', align: 'right' },
        { key: 'jp', label: 'JP', align: 'right' },
        { key: 'rencana', label: 'Rencana', align: 'right' },
        { key: 'pic_nama', label: 'PIC', align: 'left' },
      ],
      getRows: (data: any[]) => data.map((item: any, idx: number) => {
        const needs = item.rpl_needs || []
        const totals = needs.reduce((acc: any, need: any) => {
          acc.jpt_utama += need.jpt_utama || 0
          acc.jpt_pratama += need.jpt_pratama || 0
          acc.ja += need.ja || 0
          acc.jp += need.jp || 0
          acc.rencana += need.rencana || 0
          return acc
        }, { jpt_utama: 0, jpt_pratama: 0, ja: 0, jp: 0, rencana: 0 })
        const pic = item.pic?.[0] || null
        return {
          no: idx + 1,
          nama: item.nama || item.instansi_nama || '-',
          kd_provinsi: item.kd_provinsi,
          ...totals,
          pic_nama: pic?.nama_lengkap || pic?.nama || '-',
        }
      })
    }
  } else if (store.currentLevel === 'kabupaten') {
    return {
      columns: [
        { key: 'no', label: 'No', align: 'left' },
        { key: 'nama', label: 'Kab/Kota', align: 'left' },
        { key: 'jpt_utama', label: 'JPTU', align: 'right' },
        { key: 'jpt_pratama', label: 'JPTP', align: 'right' },
        { key: 'ja', label: 'JA', align: 'right' },
        { key: 'jp', label: 'JP', align: 'right' },
        { key: 'rencana', label: 'Rencana', align: 'right' },
        { key: 'pic_nama', label: 'PIC', align: 'left' },
      ],
      getRows: (_data: any[]) => {
        // Ambil geojson kabupaten dari Pinia store (diisi oleh MapComponents)
        const features = store.geoKabupatenFeatures || [];
        if (!features.length) return [];
        // Data API kabupaten
        const apiKab = store.apiData || [];
        return features.map((f: any, idx: number) => {
          const props = f.properties || {};
          const kabCode = String(props.Code ?? props.code ?? '').padStart(4, '0');
          const kabName = props.Name ?? props.kabupaten ?? props.nama ?? '-';
          // Cari data API yang cocok
          const found = apiKab.find((item: any) => String(item.kode_kab).padStart(4, '0') === kabCode);
          let totals = { jpt_utama: 0, jpt_pratama: 0, ja: 0, jp: 0, rencana: 0 };
          let pic = null;
          if (found) {
            const needs = found.rpl_needs || [];
            totals = needs.reduce((acc: any, need: any) => {
              acc.jpt_utama += need.jpt_utama || 0;
              acc.jpt_pratama += need.jpt_pratama || 0;
              acc.ja += need.ja || 0;
              acc.jp += need.jp || 0;
              acc.rencana += need.rencana || 0;
              return acc;
            }, { jpt_utama: 0, jpt_pratama: 0, ja: 0, jp: 0, rencana: 0 });
            pic = found.pic?.[0] || null;
          }
          return {
            no: idx + 1,
            nama: kabName,
            kode_kab: kabCode,
            ...totals,
            pic_nama: pic?.nama_lengkap || pic?.nama || '-',
          };
        });
      }
    }
  } else if (store.currentLevel === 'lembaga') {
    return {
      columns: [
        { key: 'no', label: 'No', align: 'left' },
        { key: 'nama', label: 'Lembaga', align: 'left' },
        { key: 'jpt_utama', label: 'JPTU', align: 'right' },
        { key: 'jpt_pratama', label: 'JPTP', align: 'right' },
        { key: 'ja', label: 'JA', align: 'right' },
        { key: 'jp', label: 'JP', align: 'right' },
        { key: 'rencana', label: 'Rencana', align: 'right' },
        { key: 'pic_nama', label: 'PIC', align: 'left' },
      ],
      getRows: (data: any[]) => data.map((item: any, idx: number) => {
        const needs = item.rpl_needs || []
        const totals = needs.reduce((acc: any, need: any) => {
          acc.jpt_utama += need.jpt_utama || 0
          acc.jpt_pratama += need.jpt_pratama || 0
          acc.ja += need.ja || 0
          acc.jp += need.jp || 0
          acc.rencana += need.rencana || 0
          return acc
        }, { jpt_utama: 0, jpt_pratama: 0, ja: 0, jp: 0, rencana: 0 })
        const pic = item.pic?.[0] || null
        return {
          no: idx + 1,
          nama: item.nama || item.instansi_nama || '-',
          ...totals,
          pic_nama: pic?.nama_lengkap || pic?.nama || '-',
        }
      })
    }
  }
  return { columns: [], getRows: () => [] }
})

const tableRows = computed(() => tableConfig.value.getRows(store.apiData || []))

function selectRegionFromTable(row: any) {
  if (store.currentLevel === 'provinsi') {
    store.setRegion({ name: row.nama, level: 'provinsi', code: String(Number(row.kd_provinsi)) })
  } else if (store.currentLevel === 'kabupaten') {
    store.setRegion({ name: row.nama, level: 'kabupaten', code: String(row.kode_kab) })
  } else if (store.currentLevel === 'lembaga') {
    store.setRegion({ name: row.nama, level: 'lembaga', code: row.kode_lembaga || '' })
  }
}
</script>

<template>
  <div class="grid grid-cols-4 min-h-screen font-sans bg-slate-50">
    <!-- SIDEBAR -->
    <div class="col-span-1 p-6 bg-white shadow-2xl z-1000 relative flex flex-col gap-6 overflow-y-auto border-r border-slate-100">
      
      <div>
        <h2 class="text-2xl font-extrabold text-slate-800 tracking-tight">
          Kebutuhan RPL
        </h2>
        <div class="mt-3 flex items-center text-sm font-medium text-slate-600 bg-slate-100 px-3 py-2.5 rounded-lg border border-slate-200">
          <IconMapPin class="w-5 h-5 mr-2 text-blue-600 shrink-0" />
          <span class="truncate">{{ store.selectedRegion?.name || 'Pilih wilayah pada Peta' }}</span>
        </div>
      </div>



      <!-- KEBUTUHAN RPL SECTION -->
      <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm transition-all hover:shadow-md">
        <div class="bg-slate-50 px-4 py-3.5 border-b border-slate-200 flex items-center">
          <IconBriefcase class="w-5 h-5 text-slate-500 mr-2" />
          <h3 class="font-bold text-slate-700">Rincian Kebutuhan</h3>
        </div>
        <div class="divide-y divide-slate-100">
          <div class="flex justify-between items-center px-4 py-3 hover:bg-slate-50 transition-colors">
            <div class="flex items-center text-slate-600">
              <IconUserStar class="w-4 h-4 mr-2 text-amber-500" />
              <span class="text-sm font-medium">JPT Utama/Madya</span>
            </div>
            <span class="font-bold text-slate-800 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full text-sm min-w-8 text-center">
              {{ store.rplData?.jpt_utama || 0 }}
            </span>
          </div>

          <div class="flex justify-between items-center px-4 py-3 hover:bg-slate-50 transition-colors">
            <div class="flex items-center text-slate-600">
              <IconUser class="w-4 h-4 mr-2 text-blue-500" />
              <span class="text-sm font-medium">JPT Pratama</span>
            </div>
            <span class="font-bold text-slate-800 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full text-sm min-w-8 text-center">
              {{ store.rplData?.jpt_pratama || 0 }}
            </span>
          </div>

          <div class="flex justify-between items-center px-4 py-3 hover:bg-slate-50 transition-colors">
            <div class="flex items-center text-slate-600">
              <IconUserCircle class="w-4 h-4 mr-2 text-indigo-500" />
              <span class="text-sm font-medium">JA</span>
            </div>
            <span class="font-bold text-slate-800 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full text-sm min-w-8 text-center">
              {{ store.rplData?.ja || 0 }}
            </span>
          </div>

          <div class="flex justify-between items-center px-4 py-3 hover:bg-slate-50 transition-colors">
            <div class="flex items-center text-slate-600">
              <IconUsers class="w-4 h-4 mr-2 text-teal-500" />
              <span class="text-sm font-medium">JP</span>
            </div>
            <span class="font-bold text-slate-800 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full text-sm min-w-8 text-center">
              {{ store.rplData?.jp || 0 }}
            </span>
          </div>

          <div class="flex justify-between items-center px-4 py-3 bg-blue-50/50">
            <div class="flex items-center text-blue-700">
              <IconCalendarEvent class="w-4 h-4 mr-2" />
              <span class="text-sm font-bold">Rencana</span>
            </div>
            <span class="font-bold text-blue-700">
              {{ store.rplData?.rencana || '-' }}
            </span>
          </div>
        </div>
      </div>

      <!-- INFORMASI PIC SECTION -->
      <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm transition-all hover:shadow-md">
        <div class="bg-slate-50 px-4 py-3.5 border-b border-slate-200 flex items-center">
          <IconId class="w-5 h-5 text-slate-500 mr-2" />
          <h3 class="font-bold text-slate-700">Informasi PIC</h3>
        </div>
        <div class="p-5 space-y-4.5">
          <div>
            <p class="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Nama</p>
            <div class="flex items-center text-sm font-semibold text-slate-800">
              {{ store.rplData?.pic_nama || '-' }}
            </div>
          </div>
          
          <div>
            <p class="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">NIP</p>
            <div class="flex items-center text-sm font-semibold text-slate-800">
              {{ store.rplData?.pic_nip || '-' }}
            </div>
          </div>

          <div>
            <p class="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Email</p>
            <div class="flex items-center text-sm text-blue-600 font-medium break-all">
              <IconMail class="w-4 h-4 mr-1.5 shrink-0 text-blue-500" />
              <a :href="`mailto:${store.rplData?.pic_email}`" v-if="store.rplData?.pic_email && store.rplData.pic_email !== '-'" class="hover:underline">
                {{ store.rplData.pic_email }}
              </a>
              <span v-else class="text-slate-800">-</span>
            </div>
          </div>

          <div>
            <p class="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">No. Kontak</p>
            <div class="flex items-center text-sm font-medium text-slate-800">
              <IconPhone class="w-4 h-4 mr-1.5 shrink-0 text-green-600" />
              {{ store.rplData?.pic_kontak || '-' }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- MAP -->
    <div class="col-span-3 relative h-full">
      <MapComponents />
    </div>

  </div>
</template>
