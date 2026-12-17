import type { Dictionary } from "@/i18n/dictionaries";
import { localizeHref, type Locale } from "@/i18n/config";

/** 데스크톱 오른쪽 아래 둥근 버튼 줄과 모바일 하단 바. 카톡·네이버는 레퍼런스와 같이 자리만 둔다. */
export function DgFloat({ locale, labels, phoneHref }: { locale: Locale; labels: Dictionary["dg"]["labels"]; phoneHref: string }) {
  const home = localizeHref(locale, "/");
  return (
    <>
      <nav className="float" aria-label={labels.quickNav}>
        <a href={phoneHref}>{labels.phone}</a>
        <a className="kakao" href="#">{labels.kakao}</a>
        <a className="naver" href="#">{labels.naver}</a>
        <a href="#main">{labels.top}</a>
      </nav>
      <nav className="bottom-bar" aria-label={labels.mobileNav}>
        <a href={phoneHref}>{labels.phone}</a>
        <a className="primary" href={`${home}#consult`}>{labels.consult}</a>
        <a href={`${home}#visit`}>{labels.directions}</a>
      </nav>
    </>
  );
}
