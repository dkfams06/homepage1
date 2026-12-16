import { AvailableLink } from "@/components/ui/AvailableLink";
import Link from "next/link";
import { Container } from "@/components/ui/Section";
import type { Dictionary } from "@/i18n/dictionaries";
import { localizeHref, type Locale } from "@/i18n/config";

/** 푸터 — MAIN_PAGE_PLAN.md §6.13 */
export function Footer({
  locale,
  site,
  nav,
  categories,
  ui,
}: {
  locale: Locale;
  site: Dictionary["site"];
  nav: Dictionary["nav"];
  categories: Dictionary["categories"];
  ui: Dictionary["ui"]["footer"];
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-bg pt-16 pb-28 md:pt-20 md:pb-[calc(var(--inquiry-bar-h,0px)+3.5rem)]">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)] lg:gap-20">
          <div className="flex flex-col gap-5">
            <p className="text-title3">
              {site.nameEn.split(" ")[0]}
            </p>
            <p className="max-w-[34ch] text-label1-reading text-ink-muted">
              {site.tagline}
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
              {site.social.filter((item) => item.href).map((item) => (
                <li key={item.label}>
                  <AvailableLink
                    href={item.href}
                    className="text-label2 text-ink-muted underline-offset-4 transition-colors hover:text-brand hover:underline"
                  >
                    {item.label}
                  </AvailableLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            <FooterColumn title={ui.menu}>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={localizeHref(locale, item.href)} className="transition-colors hover:text-brand">
                    {item.subLabel}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={localizeHref(locale, "/about/faq")} className="transition-colors hover:text-brand">
                  {ui.faq}
                </Link>
              </li>
              <li>
                <Link
                  href={`${localizeHref(locale, "/")}#location`}
                  className="transition-colors hover:text-brand"
                >
                  {ui.location}
                </Link>
              </li>
            </FooterColumn>

            <FooterColumn title={ui.service}>
              {categories.map((category) => (
                <li key={category.id}>
                  <Link href={localizeHref(locale, category.href)} className="transition-colors hover:text-brand">
                    {category.name}
                  </Link>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title={ui.contact}>
              {site.phoneHref ? (
                <li>
                  <AvailableLink href={site.phoneHref} className="transition-colors hover:text-brand">
                    {site.phone}
                  </AvailableLink>
                </li>
              ) : null}
              {site.address ? <li>{site.address}</li> : null}
              {site.hours.filter((entry) => entry.time).map((entry) => (
                <li key={entry.day} className="text-ink-muted/80">
                  {entry.day} {entry.time}
                </li>
              ))}
              <li>
                <Link href={`${localizeHref(locale, "/")}#location`} className="transition-colors hover:text-brand">
                  {ui.contactLink}
                </Link>
              </li>
            </FooterColumn>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-line pt-8 md:mt-16">
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-caption1 text-ink-muted">
            <li>{site.name}</li>
            {Object.values(site.business).filter(Boolean).map((line) => <li key={line}>{line}</li>)}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-caption1">
              <li>
                <Link href={localizeHref(locale, "/privacy")} className="font-medium transition-colors hover:text-brand">
                  {ui.privacy}
                </Link>
              </li>
              <li>
                <Link href={localizeHref(locale, "/terms")} className="text-ink-muted transition-colors hover:text-brand">
                  {ui.terms}
                </Link>
              </li>
            </ul>
            <p className="text-caption1 text-ink-muted/70">
              &copy; {year} {site.nameEn}. All rights reserved.
            </p>
          </div>
          <p className="text-caption1 text-ink-muted/70">
            {ui.disclaimer}
          </p>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-caption2 text-ink-subtle">
        {title}
      </p>
      <ul className="flex flex-col gap-2.5 text-label1 text-ink-muted">{children}</ul>
    </div>
  );
}
