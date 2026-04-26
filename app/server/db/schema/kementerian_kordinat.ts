import { pgTable, varchar, doublePrecision, bigint, integer } from 'drizzle-orm/pg-core';

export const kementerianKordinat = pgTable('kementerian_kordinat', {
  id: bigint('id', { mode: 'number' }).primaryKey().notNull(),
  Kementerian: varchar('Kementerian', { length: 255 }),
  kode_instansi: bigint('kode_instansi', { mode: 'number' }),
  alamat: varchar('alamat', { length: 255 }),
  Latitude: doublePrecision('Latitude'),
  Longitude: doublePrecision('Longitude'),
  instansi_id: integer('instansi_id'),
});
