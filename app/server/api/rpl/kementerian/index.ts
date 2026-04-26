import { db } from '~/server/db';
import { rplNeeds } from '~/server/db/schema/rpl_needs';
import { instansi } from '~/server/db/schema/instansi';
import { pic } from '~/server/db/schema/pic';
import { eq } from 'drizzle-orm';
import { kementerianKordinat } from '~/server/db/schema/kementerian_kordinat';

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
        (row) => eq(row.rpl_need.rencana, year) && (eq(row.agencyCategoryId, 1) || eq(row.agencyCategoryId, 2))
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
        (row) => eq(row.agencyCategoryId, 1) || eq(row.agencyCategoryId, 2)
      );
  }



  // Group by instansi_id (kementerian/lembaga), kumpulkan rpl_needs dan pic per lembaga
  const kementerianMap = new Map();
  const picIds = new Set();
  for (const item of needs) {
    if (!item.instansi_id) continue;
    if (!kementerianMap.has(item.instansi_id)) {
      kementerianMap.set(item.instansi_id, {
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
    kementerianMap.get(item.instansi_id).rpl_needs.push(item.rpl_need);
    if (item.rpl_need && item.rpl_need.pic_id) {
      picIds.add(item.rpl_need.pic_id);
    }
  }

  // Ambil semua PIC yang dibutuhkan sekaligus
  let picList: any[] = [];
  if (picIds.size > 0) {
    picList = await db.select().from(pic).where(
      // @ts-ignore
      (row) => picIds.has(row.id)
    );
  }

  // Masukkan data PIC ke kementerian yang sesuai
  for (const kementerian of kementerianMap.values()) {
    const kementerianPicIds = kementerian.rpl_needs.map((n: any) => n.pic_id).filter(Boolean);
    kementerian.pic = picList.filter((p) => kementerianPicIds.includes(p.id));
  }

  const data = Array.from(kementerianMap.values());

  return {
    data,
    meta: {
      year: year ?? null,
      total: data.length,
      level: 'kementerian/lembaga',
    },
  };
});

