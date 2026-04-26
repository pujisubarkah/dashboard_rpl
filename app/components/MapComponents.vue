<template>
  <div>
    <h2 class="text-center text-2xl font-bold text-[#2c5282] mb-4">
      Peta Interaktif Identifikasi Kebutuhan Relaksasi RPL
    </h2>

    <div class="flex justify-between mb-4">
      <div>
        <label for="filter" class="mr-2 font-medium">Level:</label>
        <select
          id="filter"
          v-model="filter"
          class="px-3 py-2 border rounded-md"
        >
          <option value="provinsi">Pemerintah Provinsi</option>
          <option value="kabupaten">Pemerintah Kabupaten/Kota</option>
          <option value="kementerian">Kementerian/Lembaga</option>
        </select>
      </div>
      <div>
        <label class="mr-2 font-medium">Tahun:</label>
        <button
          v-for="year in years"
          :key="year"
          @click="selectedYear = year"
          :class="[
            'px-3 py-2 rounded-md mr-2',
            selectedYear === year ? 'bg-[#2c5282] text-white' : 'bg-white border'
          ]"
        >
          {{ year }}
        </button>
      </div>
    </div>

    <div class="mb-4 flex justify-center">
      <div class="text-[#16578d] px-6 py-3 rounded-lg shadow-md text-center font-sans flex items-center space-x-4">
        <div class="text-4xl font-extrabold">{{ countIdentified }}</div>
        <div class="text-md font-semibold text-left">
          {{ filterLabel }} yang teridentifikasi Kebutuhan Relaksasi RPL <strong>{{ selectedYear }}</strong>
        </div>
      </div>
    </div>

    <div class="relative">
      <ClientOnly>
        <l-map
          :zoom="zoom"
          :center="center"
          :dragging="false"
          style="height: 600px; width: 100%; min-height: 100%;"
          :useGlobalLeaflet="false"
        >
          <l-tile-layer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />
          <l-geo-json
            v-if="geoData && filter !== 'kementerian'"
            :key="geoJsonKey"
            :geojson="filteredData"
            :options-style="styleFeature"
            :options-onEachFeature="onEachFeature"
            @click="handleGeoJsonClick"
          />
          <template v-if="filter === 'kementerian' && apiData">
            <l-circle-marker
                v-for="(item, idx) in (apiData.data || []).filter(i => i.latitude != null && i.longitude != null)"
                :key="`lembaga-${idx}`"
                :lat-lng="[item.latitude, item.longitude]"
                :radius="12"
                :color="selectedKementerian && selectedKementerian.instansi_id === item.instansi_id ? '#2c5282' : '#3182ce'"
                :fillColor="selectedKementerian && selectedKementerian.instansi_id === item.instansi_id ? '#2c5282' : '#3182ce'"
                :fillOpacity="0.7"
                :stroke="true"
                @click="() => setSelectedKementerian(item)"
              >
              <l-popup>
                <div class="font-semibold">{{ item.instansi_nama || item.nama }}</div>
                <div class="text-xs text-gray-500 mt-1">{{ item.alamat }}</div>
              </l-popup>
            </l-circle-marker>
          </template>
        </l-map>
      </ClientOnly>

      <div
        v-if="filter !== 'kementerian'"
        class="absolute bottom-4 right-4 z-50 rounded-lg bg-white p-3 text-sm leading-relaxed shadow-md"
      >
        <strong>Legenda</strong><br>
        <span class="inline-block w-4 h-4 rounded-sm bg-[#3182ce] mr-2 align-middle" />
        Wilayah Teridentifikasi<br>
        <span class="inline-block w-4 h-4 rounded-sm bg-white border border-gray-300 mr-2 align-middle" />
        Wilayah Belum Teridentifikasi
      </div>
    </div>

    <!-- Sidebar/table detail dinamis untuk kementerian/lembaga -->
    <div v-if="filter === 'kementerian' && selectedKementerian" class="mt-6 p-4 bg-white rounded-lg shadow-md border max-w-xl mx-auto">
      <h3 class="text-lg font-bold mb-2">{{ selectedKementerian.instansi_nama || selectedKementerian.nama }}</h3>
      <div v-if="selectedKementerian.alamat" class="mb-2 text-sm text-gray-600">{{ selectedKementerian.alamat }}</div>
      <div class="mb-2">
        <strong>Kebutuhan RPL:</strong>
        <ul class="list-disc ml-6">
          <li v-for="need in selectedKementerian.rpl_needs || []" :key="need.id">
            JPT Utama: <b>{{ need.jpt_utama }}</b>,
            JPT Pratama: <b>{{ need.jpt_pratama }}</b>,
            JA: <b>{{ need.ja }}</b>,
            JP: <b>{{ need.jp }}</b>,
            Rencana: <b>{{ need.rencana }}</b>
          </li>
        </ul>
      </div>
      <div v-if="selectedKementerian.pic && selectedKementerian.pic.length" class="mb-2">
        <strong>PIC:</strong>
        <ul class="list-disc ml-6">
          <li v-for="pic in selectedKementerian.pic" :key="pic.id">
            {{ pic.nama_lengkap }}<br/>
            NIP: {{ pic.nip }}<br/>
            Kontak: {{ pic.kontak }}<br/>
            Email: {{ pic.email }}
          </li>
        </ul>
      </div>
    </div>

    <!-- Modal kabupaten dihapus karena sudah digantikan sidebar -->
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, defineAsyncComponent } from 'vue';
import { useAssessmentStore } from '~/stores/useAssessment';



const apiData = ref<ApiData | null>(null);
const selectedKementerian = ref<any|null>(null);

function setSelectedKementerian(item: any) {
  selectedKementerian.value = item;
  store.setRegion({
    name: item.instansi_nama || item.nama,
    level: 'lembaga',
    code: String(item.instansi_id)
  });
  // Update rplData agar sidebar dan tabel sinkron
  const needs = item.rpl_needs || [];
  const totals = needs.reduce((acc: any, need: any) => {
    acc.jpt_utama += need.jpt_utama || 0;
    acc.jpt_pratama += need.jpt_pratama || 0;
    acc.ja += need.ja || 0;
    acc.jp += need.jp || 0;
    acc.rencana += need.rencana || 0;
    return acc;
  }, { jpt_utama: 0, jpt_pratama: 0, ja: 0, jp: 0, rencana: 0 });
  const pic = item.pic?.[0] || null;
  store.rplData = {
    ...totals,
    pic_nama: pic?.nama_lengkap || pic?.nama || '-',
    pic_nip: pic?.nip || '-',
    pic_email: pic?.email || '-',
    pic_kontak: pic?.kontak || '-',
  };
}

// Sidebar otomatis menampilkan data instansi pertama yang punya koordinat saat data baru dimuat
watch(apiData, () => {
  if (filter.value === 'kementerian' && apiData.value?.data?.length) {
    selectedKementerian.value = apiData.value.data.find(i => i.latitude != null && i.longitude != null) || null;
  }
});

const store = useAssessmentStore();

const LMap = defineAsyncComponent(() => import('@vue-leaflet/vue-leaflet').then(m => m.LMap));
const LTileLayer = defineAsyncComponent(() => import('@vue-leaflet/vue-leaflet').then(m => m.LTileLayer));
const LGeoJson = defineAsyncComponent(() => import('@vue-leaflet/vue-leaflet').then(m => m.LGeoJson));
const LMarker = defineAsyncComponent(() => import('@vue-leaflet/vue-leaflet').then(m => m.LMarker));
const LPopup = defineAsyncComponent(() => import('@vue-leaflet/vue-leaflet').then(m => m.LPopup));

const mapSources: Record<'provinsi' | 'kabupaten' | 'kementerian', string> = {
  provinsi:
    'https://raw.githubusercontent.com/denyherianto/indonesia-geojson-topojson-maps-with-38-provinces/refs/heads/main/GeoJSON/indonesia-38-provinces.geojson',
  kabupaten:
    'https://raw.githubusercontent.com/okzapradhana/indonesia-city-geojson/refs/heads/master/simplified-indonesia-cities.json',
  kementerian:
    'https://raw.githubusercontent.com/SakifAbdillah/jakartaKecamatanGeoJSON/refs/heads/master/kecamatan.geojson',
};

const years = ['2026', '2027', '2028'] as const;
type YearType = typeof years[number];
const filter = ref<'provinsi' | 'kabupaten' | 'kementerian'>('provinsi');
const selectedYear = ref<YearType>('2026');

interface FeatureCollection {
  type: string;
  features: any[];
  [key: string]: any;
}

interface ApiData {
  data: any[];
  [key: string]: any;
}

interface KabupatenModalData {
  name: string;
  code: string;
  year: string;
  hasData: boolean;
  jpt_utama: number;
  jpt_pratama: number;
  ja: number;
  jp: number;
  rencana: number;
  pic_nama: string;
  pic_nip: string;
  pic_email: string;
  pic_kontak: string;
}

const geoData = ref<FeatureCollection | null>(null);
const kabupatenModalData = ref<KabupatenModalData | null>(null);
const isKabupatenModalOpen = ref(false);

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Request failed (${res.status}) for ${url}`);
  }
  return await res.json();
};

const loadGeoData = async () => {
  try {
    geoData.value = await fetcher(mapSources[filter.value]);

    if (filter.value === 'kabupaten' && geoData.value?.features) {
      store.setGeoKabupatenFeatures(geoData.value.features);
    }

    if (filter.value === 'provinsi' && geoData.value?.features?.length) {
      console.log('Provinsi GeoJSON sample properties:', geoData.value.features[0].properties);
    }
    console.log('geoData', filter.value, geoData.value);
  } catch (error) {
    console.error('Failed to load geo data:', error);
    geoData.value = { type: 'FeatureCollection', features: [] };

    if (filter.value === 'kabupaten') {
      store.setGeoKabupatenFeatures([]);
    }
  }
};

const loadApiData = async () => {
  const apiEndpoint =
    filter.value === 'provinsi'
      ? `/api/rpl/provinsi?year=${selectedYear.value}`
      : filter.value === 'kabupaten'
      ? `/api/rpl/kabkot?year=${selectedYear.value}`
      : `/api/rpl/lembaga?year=${selectedYear.value}`;

  try {
    apiData.value = await fetcher(apiEndpoint);
    console.log('apiData', filter.value, apiData.value);
    if (apiData.value?.data) {
      store.setApiData(apiData.value.data, filter.value);
    }
  } catch (error) {
    console.error('Failed to load API data:', error);
    apiData.value = { data: [] };
  }
};

if (import.meta.client) {
  onMounted(async () => {
    await loadGeoData();
    await loadApiData();
  });

  watch(filter, async () => {
    closeKabupatenModal();
    selectedKementerian.value = null;
    store.setRegion(null);
    await loadGeoData();
    await loadApiData();
  });

  watch(selectedYear, async () => {
    closeKabupatenModal();
    selectedKementerian.value = null;
    store.setRegion(null);
    await loadApiData();
  });
}

const filterLabel = computed(() =>
  filter.value === 'kementerian'
    ? 'Kementerian/Lembaga'
    : filter.value === 'provinsi'
    ? 'Pemerintah Provinsi'
    : 'Pemerintah Kabupaten/Kota'
);

const countIdentified = computed(() =>
  apiData.value?.data?.length ?? 0
);

const center = computed<[number, number]>(() =>
  filter.value === 'kementerian' ? [-6.2, 106.8] : [-2.5, 118]
);

const zoom = computed(() => (filter.value === 'kementerian' ? 11 : 5));

const geoJsonKey = computed(() => {
  const codes = filter.value === 'provinsi'
    ? highlightProvCodes.value.join(',')
    : highlightKabCodes.value.join(',');
  return `${filter.value}-${selectedYear.value}-${codes}-${geoData.value?.features?.length ?? 0}`;
});

const highlightProvCodes = computed(() =>
  filter.value === 'provinsi' && apiData.value?.data
    ? apiData.value.data.map((item: any) => String(Number(item.kd_provinsi)))
    : []
);

const highlightProvNames = computed(() =>
  filter.value === 'provinsi' && apiData.value?.data
    ? apiData.value.data.map((item: any) => normalizeName(item.nama || item.instansi_nama || ''))
    : []
);

const highlightKabCodes = computed(() =>
  filter.value === 'kabupaten' && apiData.value?.data
    ? apiData.value.data
        .map((item: any) => {
          if (item.kode_kab != null) {
            return String(item.kode_kab).padStart(4, '0');
          }
          return '';
        })
        .filter(Boolean)
    : []
);

function normalizeName(name: string): string {
  return name
    .toLowerCase()
    .replace(/(pemerintah|pemprov|pem\.?|provinsi|kabupaten|kota|daerah khusus|daerah istimewa|\.|\s|[^a-z0-9])/g, '')
    .trim();
}

function getProvCode(props: any): string {
  if (!props) return '';
  const possibleKeys = ['KODE_PROV', 'kode_prov', 'KODE', 'kode', 'Code', 'code', 'PROV_CODE', 'prov_code', 'ID', 'id', 'PROVINSI_CODE', 'provinsi_code'];
  for (const key of possibleKeys) {
    if (props[key] != null) {
      return String(Number(props[key]));
    }
  }
  return '';
}

function getGeoJsonName(props: any): string {
  if (!props) return '';
  const name = props.Name ?? props.Province ?? props.Propinsi ?? props.PROVINSI ?? props.provinsi ?? props.Nama ?? props.nama ?? '';
  return normalizeName(String(name));
}

function getKabupatenCode(props: any): string {
  return String(props?.Code ?? props?.code ?? '').padStart(4, '0');
}

function sumRplNeeds(found: any) {
  return (found?.rpl_needs || []).reduce((acc: any, need: any) => {
    acc.jpt_utama += need.jpt_utama || 0;
    acc.jpt_pratama += need.jpt_pratama || 0;
    acc.ja += need.ja || 0;
    acc.jp += need.jp || 0;
    acc.rencana += need.rencana || 0;
    return acc;
  }, { jpt_utama: 0, jpt_pratama: 0, ja: 0, jp: 0, rencana: 0 });
}

function openKabupatenModal(name: string, code: string, found: any | null) {
  const totals = sumRplNeeds(found);
  const pic = found?.pic?.[0] || null;

  kabupatenModalData.value = {
    name,
    code,
    year: selectedYear.value,
    hasData: Boolean(found),
    jpt_utama: totals.jpt_utama,
    jpt_pratama: totals.jpt_pratama,
    ja: totals.ja,
    jp: totals.jp,
    rencana: totals.rencana,
    pic_nama: pic?.nama_lengkap || pic?.nama || '-',
    pic_nip: pic?.nip || '-',
    pic_email: pic?.email || '-',
    pic_kontak: pic?.kontak || '-',
  };

  isKabupatenModalOpen.value = true;
}

function closeKabupatenModal() {
  isKabupatenModalOpen.value = false;
}

const styleFeature = (feature: any) => {
  if (!feature) return {};
  const provCode = getProvCode(feature.properties);
  const provName = getGeoJsonName(feature.properties);
  const kabCode = getKabupatenCode(feature.properties);

  let isHighlight = false;
  if (filter.value === 'provinsi') {
    isHighlight = highlightProvCodes.value.includes(provCode) || highlightProvNames.value.includes(provName);
  } else if (filter.value === 'kabupaten') {
    isHighlight = highlightKabCodes.value.includes(kabCode);
  }

  return {
    fillColor: isHighlight ? '#3182ce' : '#e2e8f0',
    weight: 1,
    opacity: 1,
    color: isHighlight ? 'white' : '#cbd5e1',
    dashArray: '3',
    fillOpacity: isHighlight ? 0.7 : 0.3,
  };
};

const onEachFeature = (feature: any, layer: any) => {
  const name =
    feature.properties?.Name ??
    feature.properties?.Province ??
    feature.properties?.Propinsi ??
    feature.properties?.PROVINSI ??
    feature.properties?.provinsi ??
    feature.properties?.kabupaten ??
    feature.properties?.nama ??
    feature.properties?.Nama ??
    'Wilayah';

  const provCode = getProvCode(feature.properties);
  const provName = getGeoJsonName(feature.properties);
  const kabCode = getKabupatenCode(feature.properties);

  let tooltipContent = `<strong>${name}</strong>`;
  if (filter.value === 'provinsi' && apiData.value?.data?.length) {
    const found = apiData.value.data.find((item: any) => {
      const codeMatch = String(Number(item.kd_provinsi)) === provCode;
      const nameMatch = normalizeName(item.nama || item.instansi_nama || '') === provName;
      return codeMatch || nameMatch;
    });
    if (found) {
      const totals = sumRplNeeds(found);
      tooltipContent += `<br/>JPT Utama: <b>${totals.jpt_utama}</b>`;
      tooltipContent += `<br/>JPT Pratama: <b>${totals.jpt_pratama}</b>`;
      tooltipContent += `<br/>JA: <b>${totals.ja}</b>`;
      tooltipContent += `<br/>JP: <b>${totals.jp}</b>`;
      tooltipContent += `<br/>Rencana: <b>${totals.rencana}</b>`;
      tooltipContent += `<br/>PIC: <b>${found.pic?.[0]?.nama_lengkap ?? '-'}</b>`;
    }
  }

  if (filter.value === 'kabupaten' && apiData.value?.data?.length) {
    const found = apiData.value.data.find((item: any) => String(item.kode_kab).padStart(4, '0') === kabCode);
    if (found) {
      const totals = sumRplNeeds(found);
      tooltipContent += `<br/>JPT Utama: <b>${totals.jpt_utama}</b>`;
      tooltipContent += `<br/>JPT Pratama: <b>${totals.jpt_pratama}</b>`;
      tooltipContent += `<br/>JA: <b>${totals.ja}</b>`;
      tooltipContent += `<br/>JP: <b>${totals.jp}</b>`;
      tooltipContent += `<br/>PIC: <b>${found.pic?.[0]?.nama_lengkap ?? '-'}</b>`;
    }
  }

  layer.bindTooltip(tooltipContent, { permanent: false, direction: 'top' });
};

const handleGeoJsonClick = (e: any) => {
  const feature = e.layer?.feature;
  if (!feature) return;

  const name =
    feature.properties?.Name ??
    feature.properties?.Province ??
    feature.properties?.Propinsi ??
    feature.properties?.PROVINSI ??
    feature.properties?.provinsi ??
    feature.properties?.kabupaten ??
    feature.properties?.nama ??
    feature.properties?.Nama ??
    'Wilayah';

  const provCode = getProvCode(feature.properties);
  const kabCode = getKabupatenCode(feature.properties);

  if (filter.value === 'provinsi') {
    store.setRegion({ name, level: filter.value, code: provCode });
  } else if (filter.value === 'kabupaten') {
    const found = apiData.value?.data?.find((item: any) => String(item.kode_kab).padStart(4, '0') === kabCode) || null;
    store.setRegion({ name, level: filter.value, code: kabCode });
    // openKabupatenModal(name, kabCode, found); // Modal di-nonaktifkan
  }
};

const filteredData = computed<any>(() => {
  if (filter.value === 'kementerian') {
    return null;
  }
  return geoData.value;
});

function getKementerianLatLng(item: any): [number, number] {
  if (item?.latitude != null && item?.longitude != null) {
    return [item.latitude, item.longitude];
  }
  if (item?.Latitude != null && item?.Longitude != null) {
    return [item.Latitude, item.Longitude];
  }
  return [0, 0];
}
</script>

<style>
.leaflet-container {
  z-index: 1;
  background-color: transparent !important;
}
</style>
