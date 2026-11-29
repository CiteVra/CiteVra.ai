import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import { blogCopy } from '../i18n/blog';
import type { HomeLocale } from '../i18n/home';

export function blogSlug(post: CollectionEntry<'blog'>) {
  return post.id.slice(post.id.indexOf('/') + 1);
}

export function blogPostPath(locale: HomeLocale, post: CollectionEntry<'blog'>) {
  const slug = blogSlug(post).split('/').map(encodeURIComponent).join('/');
  return `${blogCopy[locale].href}${slug}/`;
}

export async function getBlogPosts(locale: HomeLocale) {
  return (
    await getCollection('blog', (post) => post.id.startsWith(`${locale}/`) && !post.data.draft)
  ).sort((first, second) => second.data.pubDate.valueOf() - first.data.pubDate.valueOf());
}

export async function getBlogPaths(locale: HomeLocale) {
  return (await getBlogPosts(locale)).map((post) => ({
    params: { slug: blogSlug(post) },
    props: { post },
  }));
}

export async function blogFeed(locale: HomeLocale, site: URL) {
  const copy = blogCopy[locale];
  const posts = await getBlogPosts(locale);
  return rss({
    title: copy.title,
    description: copy.description,
    site,
    items: posts
      .filter((post) => !post.data.noindex)
      .map((post) => ({
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.pubDate,
        link: blogPostPath(locale, post),
      })),
    customData: `<language>${copy.lang}</language>`,
  });
}
