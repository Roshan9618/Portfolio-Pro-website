import { notFound } from "next/navigation";
import Manager from "@/components/Manager";
import { SCHEMA } from "@/lib/schema";
export default function Content({ params }: { params: { col: string } }) {
  const s = SCHEMA[params.col]; if (!s || s.hidden) notFound();
  return <Manager col={params.col} title={s.title} fields={s.fields} />;
}
