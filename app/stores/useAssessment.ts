import { defineStore } from 'pinia'

// Helper untuk normalisasi nama (sama dengan MapComponents.vue)
function normalizeName(name: string): string {
  return name
    .toLowerCase()
    .replace(/(pemerintah|pemprov|pemkab|pemkot|provinsi|kabupaten|kota|daerah khusus|daerah istimewa|\s|[^a-z0-9])/g, '')
    .trim()
}



export const useAssessmentStore = defineStore('assessment', {
  state: () => ({
    selectedRegion: null as any,
    rplData: null as any,
    apiData: [] as any[],
    currentLevel: 'provinsi' as string,
    geoKabupatenFeatures: [] as any[]
  }),

  actions: {
    setRegion(region: any) {
      this.selectedRegion = region

      if (this.apiData.length > 0 && region?.name) {
        const normalizedTarget = normalizeName(region.name)
        
        const found = this.apiData.find((p: any) => {
          // 1. Try matching by code if available
           if (region.level === 'kabupaten' && region.code) {
             // Samakan format kode kabupaten: padStart(4, '0')
             if (String(p.kode_kab || p.kd_kabkot).padStart(4, '0') === String(region.code).padStart(4, '0')) return true;
           }
          if (region.level === 'provinsi' && region.code) {
             if (String(Number(p.kd_provinsi)) === region.code) return true;
          }

          // 2. Fallback to matching by normalized name
          const instansiName = p.instansi_nama || p.nama || p.Kementerian || ''
          return normalizeName(instansiName) === normalizedTarget || instansiName === region.name
        })
        
        if (found && found.rpl_needs && found.rpl_needs.length > 0) {
          const totals = found.rpl_needs.reduce((acc: any, need: any) => {
            acc.jpt_utama += need.jpt_utama || 0;
            acc.jpt_pratama += need.jpt_pratama || 0;
            acc.ja += need.ja || 0;
            acc.jp += need.jp || 0;
            acc.rencana += need.rencana || 0;
            return acc;
          }, { jpt_utama: 0, jpt_pratama: 0, ja: 0, jp: 0, rencana: 0 });

          const pic = found.pic && found.pic.length > 0 ? found.pic[0] : null;
          this.rplData = {
            jpt_utama: totals.jpt_utama,
            jpt_pratama: totals.jpt_pratama,
            ja: totals.ja,
            jp: totals.jp,
            rencana: totals.rencana || '-',
            pic_nama: pic?.nama_lengkap || pic?.nama || '-',
            pic_nip: pic?.nip || '-',
            pic_email: pic?.email || '-',
            pic_kontak: pic?.kontak || '-'
          }
          return
        }
      }

      // Default state if not found
      this.rplData = {
        jpt_utama: 0,
        jpt_pratama: 0,
        ja: 0,
        jp: 0,
        rencana: "-",
        pic_nama: "-",
        pic_nip: "-",
        pic_email: "-",
        pic_kontak: "-"
      }
    },
    setApiData(data: any[], level: string) {
      this.apiData = data
      this.currentLevel = level
    },
    setGeoKabupatenFeatures(features: any[]) {
      this.geoKabupatenFeatures = features
    }
  }
})
