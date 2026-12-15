import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AssetImage } from "@/components/ui/AssetImage";
import { Container, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, localeTags } from "@/i18n/config";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, pageGraph, pageMetadata, postIds, schemaIds, siteUrl } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; postId: string }> };

export function generateStaticParams() {
  return postIds.map((postId) => ({ postId }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, postId } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = await getDictionary(locale);
  const post = dictionary.posts.find((item) => item.id === postId);
  if (!post) return {};
  return pageMetadata({
    locale,
    path: `/blog/${postId}`,
    title: `${post.title} | ${dictionary.site.name}`,
    description: post.excerpt,
    dictionary,
    type: "article",
  });
}

export default async function PostPage({ params }: Props) {
  const { locale, postId } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = await getDictionary(locale);
  const post = dictionary.posts.find((item) => item.id === postId);
  if (!post) notFound();

  const date = new Intl.DateTimeFormat(localeTags[locale], {
    year: "numeric",
    month: locale === "en" ? "long" : "2-digit",
    day: "2-digit",
    timeZone: "Asia/Seoul",
  }).format(new Date(`${post.date}T00:00:00+09:00`));

  const path = `/blog/${postId}`;
  const jsonLd = pageGraph({
    locale,
    path,
    name: post.title,
    homeName: dictionary.site.name,
    crumbs: [
      { name: dictionary.nav[2].subLabel, path: "/blog" },
      { name: post.title, path },
    ],
    nodes: [
      {
        "@type": "BlogPosting",
        "@id": `${absoluteUrl(locale, path)}#article`,
        headline: post.title,
        description: post.excerpt,
        datePublished: post.date,
        inLanguage: locale,
        image: `${siteUrl}${post.image}`,
        mainEntityOfPage: { "@id": schemaIds.page(locale, path) },
        publisher: { "@id": schemaIds.organization },
      },
    ],
  });

  return (
    <article>
      <JsonLd data={jsonLd} />
      <section className="bg-bg-alt pt-32 pb-16 md:pt-40 md:pb-24">
        <Container className="max-w-4xl">
          <Reveal className="flex flex-col gap-6 text-center">
            <p className="text-label2 font-semibold text-brand">{post.category}</p>
            <h1 className="text-display3 font-bold text-balance sm:text-display2">{post.title}</h1>
            <time dateTime={post.date} className="text-label1 text-ink-muted">{date}</time>
          </Reveal>
        </Container>
      </section>
      <Section tone="base">
        <Container className="max-w-4xl">
          <Reveal>
            <AssetImage src={post.image} alt={post.imageAlt} ratio="4/3" sizes="(min-width: 1024px) 896px, 100vw" />
          </Reveal>
          <Reveal delay={100} className="mx-auto mt-12 flex max-w-[68ch] flex-col gap-8 md:mt-16">
            <p className="text-heading2 text-ink">{post.excerpt}</p>
            <p className="border-l-2 border-line-strong pl-5 text-label1-reading text-ink-muted">
              {dictionary.ui.footer.disclaimer}
            </p>
          </Reveal>
        </Container>
      </Section>
    </article>
  );
}
