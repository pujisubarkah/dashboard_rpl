import { pgTable, integer, timestamp, boolean } from 'drizzle-orm/pg-core';

export const rplNeeds = pgTable('rpl_needs', {
  id: integer('id').primaryKey().notNull(),
  instansi_id: integer('instansi_id'),
  jpt_utama: integer('jpt_utama'),
  jpt_pratama: integer('jpt_pratama'),
  ja: integer('ja'),
  jp: integer('jp'),
  created_at: timestamp('created_at'),
  rencana: integer('rencana'),
  is_2026: boolean('is_2026'),
  is_2027: boolean('is_2027'),
  is_2028: boolean('is_2028'),
  pic_id: integer('pic_id'),
});
