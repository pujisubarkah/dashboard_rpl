import { db } from '~/server/db';
import { kementerianKordinat } from '~/server/db/schema/kementerian_kordinat';
import { eq } from 'drizzle-orm';

export default defineEventHandler(async (event) => {
  const method = event.node.req.method;

  if (method === 'GET') {
    // Get all
    const data = await db.select().from(kementerianKordinat);
    return data;
  }

  if (method === 'POST') {
    const body = await readBody(event);
    const inserted = await db.insert(kementerianKordinat).values(body).returning();
    return inserted[0];
  }

  if (method === 'PUT') {
    const body = await readBody(event);
    if (!body.id) throw createError({ statusCode: 400, statusMessage: 'ID is required' });
    const updated = await db.update(kementerianKordinat)
      .set(body)
      .where(eq(kementerianKordinat.id, body.id))
      .returning();
    return updated[0];
  }

  if (method === 'DELETE') {
    const body = await readBody(event);
    if (!body.id) throw createError({ statusCode: 400, statusMessage: 'ID is required' });
    await db.delete(kementerianKordinat).where(eq(kementerianKordinat.id, body.id));
    return { success: true };
  }

  throw createError({ statusCode: 405, statusMessage: 'Method Not Allowed' });
});
