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
        instansi_nama: instansi.agencyName,
        rpl_need: rplNeeds,
      })
      .from(rplNeeds)
      .leftJoin(instansi, eq(rplNeeds.instansi_id, instansi.id))
      .where(
        year === 2026 ? eq(rplNeeds.is_2026, true) :
        year === 2027 ? eq(rplNeeds.is_2027, true) :
        year === 2028 ? eq(rplNeeds.is_2028, true) :
        undefined
      );
  } else {
    needs = await db
      .select({
        instansi_id: rplNeeds.instansi_id,
        rencana: rplNeeds.rencana,
        kodeProv: instansi.kodeProv,
        instansi_nama: instansi.agencyName,
        rpl_need: rplNeeds,
      })
      .from(rplNeeds)
      .leftJoin(instansi, eq(rplNeeds.instansi_id, instansi.id));
  }


  // Group by kodeProv, kumpulkan rpl_needs dan pic per provinsi
  const provinsiMap = new Map();
  const picIds = new Set();
  for (const item of needs) {
    if (!item.kodeProv) continue;
    if (!provinsiMap.has(item.kodeProv)) {
      provinsiMap.set(item.kodeProv, {
        kd_provinsi: String(item.kodeProv),
        instansi_nama: item.instansi_nama,
        nama: item.instansi_nama,
        rpl_needs: [],
        pic: [],
      });
    }
    provinsiMap.get(item.kodeProv).rpl_needs.push(item.rpl_need);
    if (item.rpl_need && item.rpl_need.pic_id) {
      picIds.add(item.rpl_need.pic_id);
    }
  }

  // Ambil semua PIC yang dibutuhkan sekaligus
  let picList: any[] = [];
  if (picIds.size > 0) {
    picList = await db.select().from(pic).where(inArray(pic.id, Array.from(picIds) as number[]));
  }

  // Masukkan data PIC ke provinsi yang sesuai
  for (const prov of provinsiMap.values()) {
    const provPicIds = prov.rpl_needs.map((n: any) => n.pic_id).filter(Boolean);
    prov.pic = picList.filter((p) => provPicIds.includes(p.id));
  }

  const data = Array.from(provinsiMap.values());

  return {
    data,
    meta: {
      year: year ?? null,
      total: data.length,
      level: 'provinsi',
    },
  };
});

