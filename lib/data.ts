import { getDb } from "./mongodb";
export async function all(col: string, filter: any = {}, sort: any = { order: 1, createdAt: -1 }, limit = 0) {
  const db = await getDb(); let c = db.collection(col).find(filter).sort(sort); if (limit) c = c.limit(limit);
  return JSON.parse(JSON.stringify(await c.toArray())) as any[];
}
export async function one(col: string, filter: any) {
  const r = await (await getDb()).collection(col).findOne(filter);
  return r ? (JSON.parse(JSON.stringify(r)) as any) : null;
}
export const live = () => ({ published: true, $or: [{ publishAt: { $exists: false } }, { publishAt: "" }, { publishAt: { $lte: new Date().toISOString() } }] });
