import { getCollection, type CollectionEntry } from 'astro:content'

export type BlogEntry = CollectionEntry<'blog'>

export function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_~\-|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function estimateReadingTime(md: string): number {
  const plain = stripMarkdown(md)
  const cnChars = (plain.match(/[\u4e00-\u9fa5]/g) || []).length
  const enWords = (plain.replace(/[\u4e00-\u9fa5]/g, ' ').match(/[a-zA-Z0-9]+/g) || []).length
  return Math.max(1, Math.ceil(cnChars / 320 + enWords / 200))
}

export function formatDateCN(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}年${m}月${d}日`
}

export function formatDateShort(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}.${m}.${d}`
}

export function getPostWorkSlug(post: BlogEntry): string | undefined {
  return post.data.work || post.data.project || post.data.game
}

export async function getPublishedPosts(): Promise<BlogEntry[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft)
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}

export async function getPostsByWorkSlug(workSlug: string): Promise<BlogEntry[]> {
  const posts = await getPublishedPosts()
  return posts.filter((post) => getPostWorkSlug(post) === workSlug)
}
