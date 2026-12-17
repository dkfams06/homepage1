import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";
import { DgHeader } from "@/components/dg/DgHeader";
import { DgFooter } from "@/components/dg/DgFooter";
import { DgFloat } from "@/components/dg/DgFloat";

/** 공개 페이지 틀. 담결 레퍼런스의 헤더·푸터·플로팅 버튼을 그대로 쓰고, 맨 위에 시연용 표시를 둔다. */
export default async function PublicLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = await getDictionary(locale);
  const labels = dictionary.dg.labels;
  return (
    <div className="dg">
      <a className="skip" href="#main">{labels.skip}</a>
      <p className="demo-notice" role="note">{dictionary.ui.header.demoNotice}</p>
      <DgHeader locale={locale} labels={labels} site={dictionary.site} categories={dictionary.categories} />
      <main id="main" tabIndex={-1}>{children}</main>
      <DgFooter locale={locale} dictionary={dictionary} />
      <DgFloat locale={locale} labels={labels} phoneHref={dictionary.site.phoneHref} />
    </div>
  );
}
