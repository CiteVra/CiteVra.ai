import { blogFeed } from '../lib/blog';

export function GET({ site }) {
  return blogFeed('en', site);
}
