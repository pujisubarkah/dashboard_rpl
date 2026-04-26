import { db } from '~/server/db';
import { rplNeeds } from '~/server/db/schema/rpl_needs';
import { instansi } from '~/server/db/schema/instansi';
import { pic } from '~/server/db/schema/pic';
import { eq, and, or, inArray } from 'drizzle-orm';import { kementerianKordinat } from '~/server/db/schema/kementerian_kordinat';

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const year = query.year ? Number(query.year) : undefined;

  let needs = [];
  if (year) {
    needs = await db
      .select({
        instansi_id: rplNeeds.instansi_id,
        rencana: rplNeeds.rencana,
        agencyCategoryId: instansi.agencyCategoryId,
        instansi_nama: instansi.agencyName,
        rpl_need: rplNeeds,
        latitude: kementerianKordinat.Latitude,
        longitude: kementerianKordinat.Longitude,
        alamat: kementerianKordinat.alamat,
      })
      .from(rplNeeds)
      .leftJoin(instansi, eq(rplNeeds.instansi_id, instansi.id))
      .leftJoin(kementerianKordinat, eq(rplNeeds.instansi_id, kementerianKordinat.instansi_id))
      .where(
        and(
          year === 2026 ? eq(rplNeeds.is_2026, true) :
          year === 2027 ? eq(rplNeeds.is_2027, true) :
          year === 2028 ? eq(rplNeeds.is_2028, true) :
          undefined,
          or(eq(instansi.agencyCategoryId, 1), eq(instansi.agencyCategoryId, 2))
        )
      );
  } else {
    needs = await db
      .select({
        instansi_id: rplNeeds.instansi_id,
        rencana: rplNeeds.rencana,
        agencyCategoryId: instansi.agencyCategoryId,
        instansi_nama: instansi.agencyName,
        rpl_need: rplNeeds,
        latitude: kementerianKordinat.Latitude,
        longitude: kementerianKordinat.Longitude,
        alamat: kementerianKordinat.alamat,
      })
      .from(rplNeeds)
      .leftJoin(instansi, eq(rplNeeds.instansi_id, instansi.id))
      .leftJoin(kementerianKordinat, eq(rplNeeds.instansi_id, kementerianKordinat.instansi_id))
      .where(
        or(eq(instansi.agencyCategoryId, 1), eq(instansi.agencyCategoryId, 2))
      );
  }



  // Group by instansi_id (lembaga/kementerian), kumpulkan rpl_needs dan pic per lembaga
  const lembagaMap = new Map();
  const picIds = new Set();
  for (const item of needs) {
    if (!item.instansi_id) continue;
    if (!lembagaMap.has(item.instansi_id)) {
      lembagaMap.set(item.instansi_id, {
        instansi_id: item.instansi_id,
        instansi_nama: item.instansi_nama,
        nama: item.instansi_nama,
        latitude: item.latitude,
        longitude: item.longitude,
        alamat: item.alamat,
        rpl_needs: [],
        pic: [],
      });
    }
    lembagaMap.get(item.instansi_id).rpl_needs.push(item.rpl_need);
    if (item.rpl_need && item.rpl_need.pic_id) {
      picIds.add(item.rpl_need.pic_id);
    }
  }

  // Ambil semua PIC yang dibutuhkan sekaligus
  let picList: any[] = [];
  if (picIds.size > 0) {
    picList = await db.select().from(pic).where(inArray(pic.id, Array.from(picIds) as number[]));
  }

  // Masukkan data PIC ke lembaga yang sesuai
  for (const lembaga of lembagaMap.values()) {
    const lembagaPicIds = lembaga.rpl_needs.map((n: any) => n.pic_id).filter(Boolean);
    lembaga.pic = picList.filter((p) => lembagaPicIds.includes(p.id));
  }

  const data = Array.from(lembagaMap.values());

  return {
    data,
    meta: {
      year: year ?? null,
      total: data.length,
      level: 'kementerian/lembaga',
    },
  };
});

