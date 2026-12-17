import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import { localizeHref, type Locale } from "@/i18n/config";

/** 담결 레퍼런스의 어두운 푸터: 지도 자리, 연락처, 진료시간, 사업자 정보. */
export function DgFooter({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { footer, site: extra } = dictionary.dg;
  const site = dictionary.site;
  return (
    <footer className="footer footer--dark">
      <div className="container">
        <div className="fgrid">
          <div>
            <span className="en">{footer.location}</span>
            <div className="map">
              <div className="shot" role="img" aria-label={footer.mapLabel}>
                <span>{footer.mapNote}</span>
              </div>
            </div>
          </div>
          <div>
            <span className="en">{footer.contact}</span>
            <h4>{extra.legalName}</h4>
            <p>{site.address}, {site.addressDetail}</p>
            <a className="tel" href={site.phoneHref}>{site.phone}</a>
          </div>
          <div>
            <span className="en">{footer.hours}</span>
            <table>
              <tbody>
                {footer.hoursRows.map((row) => (
                  <tr key={row.term}>
                    <td>{row.term}</td>
                    <td>{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="bottom">
          <span>{footer.ceo}</span>
          <span>{footer.registration}</span>
          <span>{footer.adReview}</span>
          <Link href={`${localizeHref(locale, "/service/eye-revision")}#cost`}>{footer.links.fees}</Link>
          <Link href={localizeHref(locale, "/privacy")}>{footer.links.privacy}</Link>
          <Link href={localizeHref(locale, "/terms")}>{footer.links.terms}</Link>
          <Link href={localizeHref(locale, "/blog")}>{footer.links.columns}</Link>
        </div>
        <p className="ref-note">{footer.refNote}</p>
      </div>
    </footer>
  );
}
