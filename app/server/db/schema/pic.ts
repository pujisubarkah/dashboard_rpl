import { pgTable, integer, text, varchar, timestamp } from 'drizzle-orm/pg-core';

export const pic = pgTable('pic', {
  id: integer('id').primaryKey().notNull(),
  instansi_id: integer('instansi_id'),
  nama_lengkap: text('nama_lengkap'),
  nip: varchar('nip', { length: 255 }),
  kontak: varchar('kontak', { length: 255 }),
  email: varchar('email', { length: 255 }),
  created_at: timestamp('created_at'),
});
