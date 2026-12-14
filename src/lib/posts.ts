import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

const byPin = (a: Post, b: Post) => (a.data.pinned ?? 0) - (b.data.pinned ?? 0);
const byDateDesc = (a: Post, b: Post) => b.data.date.valueOf() - a.data.date.valueOf();

/** 공개 글을 고정 글 먼저(pinned 오름차순), 나머지는 최신순으로 돌려준다. */
export async function getSortedPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const pinned = posts.filter((p) => p.data.pinned !== undefined).sort(byPin);
  const rest = posts.filter((p) => p.data.pinned === undefined).sort(byDateDesc);
  return [...pinned, ...rest];
}

export const isPinned = (post: Post) => post.data.pinned !== undefined;
