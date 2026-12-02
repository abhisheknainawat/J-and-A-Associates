/** Advocates and practice areas for feedback forms and filters, from the site's content collections. */
import { getCollection } from 'astro:content';

export async function directory() {
  const people = (await getCollection('people')).sort((a, b) => a.data.order - b.data.order);
  const practice = (await getCollection('practice')).sort((a, b) => a.data.order - b.data.order);
  const advocates = people.map((p) => ({ id: p.id, name: p.data.name }));
  const practices = practice.map((p) => ({ id: p.id, name: p.data.title }));
  const name = (list: { id: string; name: string }[]) => (id: string | null) =>
    id === null ? 'Not specified' : list.find((x) => x.id === id)?.name ?? id;
  return { advocates, practices, advocateName: name(advocates), practiceName: name(practices) };
}
