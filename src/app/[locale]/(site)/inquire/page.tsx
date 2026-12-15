import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ContactUs } from "@/components/sections/ContactUs";
import { InquiryAlternatives } from "@/components/InquiryAlternatives";
import { AssetImage } from "@/components/ui/AssetImage";
import { InquiryButton } from "@/components/ui/InquiryButton";
import { Container, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, localizeHref } from "@/i18n/config";
import { JsonLd } from "@/components/JsonLd";
import { pageGraph, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = await getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/inquire",
    title: `${dictionary.nav[3].subLabel} | ${dictionary.site.name}`,
    description: dictionary.home.inquire.description,
    dictionary,
  });
}

export default async function InquirePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = await getDictionary(locale);
  const content = dictionary.home.inquire;

  return (
    <>
      <JsonLd data={pageGraph({
        locale,
        path: "/inquire",
        type: "ContactPage",
        name: dictionary.nav[3].subLabel,
        homeName: dictionary.site.name,
        crumbs: [{ name: dictionary.nav[3].subLabel, path: "/inquire" }],
      })} />
      <Section tone="alt" className="pt-32 md:pt-40">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.8fr)] lg:gap-24">
            <Reveal className="flex flex-col gap-7">
              <h1 className="text-display3 font-bold text-balance sm:text-display2">
                {content.heading.map((line) => (
                  <span key={line} className="block">{line}{" "}</span>
                ))}
              </h1>
              <p className="max-w-[48ch] text-body2-reading text-ink-muted">{content.description}</p>
              <InquiryButton variant="primary" className="self-start">{content.primaryCta.label}</InquiryButton>
              <p className="text-label1-reading text-ink-muted">
                {content.hoursNotice}
                <br />
                {content.responseNotice}
              </p>
              <InquiryAlternatives
                availability={dictionary.inquiryAvailability}
                contact={dictionary.contact}
                site={dictionary.site}
              />
              <Link
                href={localizeHref(locale, "/about/faq")}
                className="self-start border-b border-brand/40 pb-1 text-label1 text-brand transition-colors hover:border-brand"
              >
                {dictionary.faq.linkLabel}
              </Link>
            </Reveal>
            <Reveal delay={100}>
              <AssetImage src={content.image.src} alt={content.image.alt} ratio="4/5" sizes="(min-width: 1024px) 40vw, 100vw" />
            </Reveal>
          </div>
        </Container>
      </Section>
      <ContactUs content={dictionary.contact} site={dictionary.site} ui={dictionary.ui.location} />
    </>
  );
}
