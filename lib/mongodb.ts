import { MongoClient, Db } from "mongodb";
import { SETTINGS } from "./schema";
const g = globalThis as unknown as { _mongo?: Promise<MongoClient> };
function client() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI missing in env");
  return g._mongo ?? (g._mongo = new MongoClient(uri).connect());
}
export async function getDb(): Promise<Db> { return (await client()).db(process.env.MONGODB_DB || "portfolio"); }
export async function getSettings(): Promise<Record<string, any>> {
  const base: Record<string, any> = Object.fromEntries(SETTINGS.map((f) => [f.n, f.d ?? (f.t === "bool" ? false : f.t === "num" ? 0 : "")]));
  try {
    const s = await (await getDb()).collection("settings").findOne({ key: "site" });
    if (s) { const { _id, key, ...rest } = s as any; return { ...base, ...rest }; }
  } catch {}
  return base;
}
