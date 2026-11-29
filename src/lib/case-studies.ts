import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import { homeLocales, type HomeLocale } from '../i18n/home';

function caseSlug(study: CollectionEntry<'case-studies'>) {
  return study.id.slice(study.id.indexOf('/') + 1);
}

export function caseStudyPath(locale: HomeLocale, study: CollectionEntry<'case-studies'>) {
  const slug = caseSlug(study).split('/').map(encodeURIComponent).join('/');
  return `${homeLocales[locale].href}case-studies/${slug}/`;
}

export async function getCaseStudies(locale: HomeLocale) {
  return (
    await getCollection(
      'case-studies',
      (study) => study.id.startsWith(`${locale}/`) && !study.data.draft
    )
  ).sort((first, second) => second.data.pubDate.valueOf() - first.data.pubDate.valueOf());
}

export async function getCaseStudyPaths(locale: HomeLocale) {
  return (await getCaseStudies(locale)).map((caseStudy) => ({
    params: { slug: caseSlug(caseStudy) },
    props: { caseStudy },
  }));
}
