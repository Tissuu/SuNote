import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { siteMetadata } from '../config/site.js';

export async function GET(context) {
  const posts = await getCollection('posts');
  
  // Sort posts by date (most recent first)
  const sortedPosts = posts.sort((a, b) => 
    new Date(b.data.date).valueOf() - new Date(a.data.date).valueOf()
  );
  
  return rss({
    title: siteMetadata.name,
    description: siteMetadata.description,
    site: context.site,
    items: sortedPosts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.excerpt,
      link: `/posts/${post.id}/`,
    })),
    customData: `<language>${siteMetadata.language}</language>`,
  });
}
