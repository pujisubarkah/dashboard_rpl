import { db } from '~/server/db';
import { rplNeeds } from '~/server/db/schema/rpl_needs';
import { instansi } from '~/server/db/schema/instansi';
import { pic } from '~/server/db/schema/pic';
import { eq, and, or, inArray } from 'drizzle-orm';
export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const year = query.year ? Number(query.year) : undefined;

  let needs = [];
  if (year) {
    needs = await db
      .select({
        instansi_id: rplNeeds.instansi_id,
        rencana: rplNeeds.rencana,
        kodeProv: instansi.kodeProv,
        kodeKab: instansi.kodeKab,
        instansi_nama: instansi.agencyName,
        agencyCategoryId: instansi.agencyCategoryId,
        rpl_need: rplNeeds,
      })
      .from(rplNeeds)
      .leftJoin(instansi, eq(rplNeeds.instansi_id, instansi.id))
      .where(
        and(
          year === 2026 ? eq(rplNeeds.is_2026, true) :
          year === 2027 ? eq(rplNeeds.is_2027, true) :
          year === 2028 ? eq(rplNeeds.is_2028, true) :
          undefined,
          or(eq(instansi.agencyCategoryId, 4), eq(instansi.agencyCategoryId, 5))
        )
      );
  } else {
    needs = await db
      .select({
        instansi_id: rplNeeds.instansi_id,
        rencana: rplNeeds.rencana,
        kodeProv: instansi.kodeProv,
        kodeKab: instansi.kodeKab,
        instansi_nama: instansi.agencyName,
        agencyCategoryId: instansi.agencyCategoryId,
        rpl_need: rplNeeds,
      })
      .from(rplNeeds)
      .leftJoin(instansi, eq(rplNeeds.instansi_id, instansi.id))
      .where(
        or(eq(instansi.agencyCategoryId, 4), eq(instansi.agencyCategoryId, 5))
      );
  }


  // Group by instansi_id (kabupaten/kota), kumpulkan rpl_needs dan pic per kab/kota
  const kabkotMap = new Map();
  const picIds = new Set();
  for (const item of needs) {
    if (!item.instansi_id) continue;
    if (!kabkotMap.has(item.instansi_id)) {
      kabkotMap.set(item.instansi_id, {
        instansi_id: item.instansi_id,
        instansi_nama: item.instansi_nama,
        nama: item.instansi_nama,
        kode_provinsi: item.kodeProv,
        kode_kab: item.kodeKab,
        rpl_needs: [],
        pic: [],
      });
    }
    kabkotMap.get(item.instansi_id).rpl_needs.push(item.rpl_need);
    if (item.rpl_need && item.rpl_need.pic_id) {
      picIds.add(item.rpl_need.pic_id);
    }
  }

  // Ambil semua PIC yang dibutuhkan sekaligus
  let picList: any[] = [];
  if (picIds.size > 0) {
    picList = await db.select().from(pic).where(inArray(pic.id, Array.from(picIds) as number[]));
  }

  // Masukkan data PIC ke kab/kota yang sesuai
  for (const kabkot of kabkotMap.values()) {
    const kabkotPicIds = kabkot.rpl_needs.map((n: any) => n.pic_id).filter(Boolean);
    kabkot.pic = picList.filter((p) => kabkotPicIds.includes(p.id));
  }

  const data = Array.from(kabkotMap.values());

  // total = jumlah instansi_id unik (sudah sesuai dengan data.length)
  return {
    data,
    meta: {
      year: year ?? null,
      total: data.length, // jumlah instansi_id unik
      level: 'kabupaten/kota',
    },
  };
});

