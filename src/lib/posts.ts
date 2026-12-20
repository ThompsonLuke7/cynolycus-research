import { getCollection, type CollectionEntry } from 'astro:content';

export type Kind = 'articles' | 'papers';
export type Post<K extends Kind = Kind> = CollectionEntry<K>;

const ROUTE: Record<Kind, string> = { articles: '/article', papers: '/paper' };
export const LABEL: Record<Kind, string> = { articles: 'Article', papers: 'Paper' };

export const postUrl = (kind: Kind, id: string) => `${ROUTE[kind]}/${id}`;

/** Published posts of one kind, newest first. Drafts are included only in `astro dev`. */
export async function getPosts<K extends Kind>(kind: K): Promise<Post<K>[]> {
  const posts = (await getCollection(kind, (p: Post<K>) => import.meta.env.DEV || !p.data.draft)) as Post<K>[];
  const byNumber = new Map<number, string>();
  for (const p of posts) {
    // A digits-only name would be indistinguishable from a short link (/paper/1).
    if (/^\d+$/.test(p.id)) throw new Error(`${kind}/${p.id}: a post name must not be only digits`);
    const other = byNumber.get(p.data.number);
    if (other) throw new Error(`${kind}: number ${p.data.number} is used by both "${other}" and "${p.id}"`);
    byNumber.set(p.data.number, p.id);
  }
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || b.data.number - a.data.number);
}

/** Static paths for /article/[key] or /paper/[key]: the named page plus a redirect from its number. */
export async function postPaths<K extends Kind>(kind: K) {
  const posts = await getPosts(kind);
  return posts.flatMap((post) => [
    { params: { key: post.id }, props: { post, redirect: false } },
    { params: { key: String(post.data.number) }, props: { post, redirect: true } },
  ]);
}

/** The companion post (article <-> paper), or undefined when absent or a draft outside dev. */
export async function companion(post: Post): Promise<{ kind: Kind; post: Post } | undefined> {
  const kind: Kind = post.collection === 'articles' ? 'papers' : 'articles';
  const ref = post.collection === 'articles' ? (post as Post<'articles'>).data.paper : (post as Post<'papers'>).data.article;
  if (!ref) return undefined;
  const match = (await getPosts(kind)).find((p) => p.id === ref.id);
  return match ? { kind, post: match } : undefined;
}

/** Dates are calendar days written in front matter; format them in UTC so they never shift a day. */
export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
