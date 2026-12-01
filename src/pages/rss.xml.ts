import rss from '@astrojs/rss'
import type { APIContext } from 'astro'
import { siteConfig } from '@/data/site'
import { getPublishedPosts } from '@/utils/blog'

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts()
  return rss({
    title: siteConfig.title,
    description: siteConfig.description,
    site: context.site ?? siteConfig.url,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.excerpt || post.data.title,
      link: `/blog/${post.id}/`,
      categories: [post.data.category, ...post.data.tags]
    }))
  })
}
