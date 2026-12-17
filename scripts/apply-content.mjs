// scripts/content/<locale>.mjs 의 병원 문구를 src/i18n/dictionaries/<locale>.json 에 합친다.
// 화면 전용 문구는 dg 아래에, 하위 페이지가 함께 쓰는 정보(site, doctors, categories, posts, faq 등)는 기존 키에 넣는다.
// 사용법: node scripts/apply-content.mjs [ko en zh ja]
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const locales = process.argv.slice(2).length ? process.argv.slice(2) : ["ko", "en", "zh", "ja"];

const splitList = (text) => text.split(/\s*[,，、]\s*/).filter(Boolean);

for (const locale of locales) {
  const file = path.join(root, "src", "i18n", "dictionaries", `${locale}.json`);
  const d = JSON.parse(fs.readFileSync(file, "utf8"));
  const c = (await import(pathToFileURL(path.join(root, "scripts", "content", `${locale}.mjs`)).href)).default;

  d.meta.title = c.meta.title;
  d.meta.description = c.meta.description;

  Object.assign(d.site, {
    name: c.site.name,
    nameEn: c.site.nameEn,
    tagline: c.site.tagline,
    phone: c.site.phone,
    phoneHref: "tel:020000000",
    address: c.site.address,
    addressDetail: c.site.addressDetail,
    parking: c.site.parking,
    transit: [c.site.transit],
    landmark: "",
    hours: c.hours.map((h) => ({ day: h.label, time: h.time })),
    business: { ceo: c.site.ceo, registration: c.site.registration, manager: "" },
  });

  c.nav.forEach((label, index) => {
    d.nav[index].subLabel = label;
  });
  d.ui.header.demoNotice = c.demoNotice;
  d.ui.header.consult = c.labels.consult;

  d.categories = c.categories.map(({ id, name, nameEn, lead, description, concerns, image }) => ({
    id, name, nameEn, lead, description, concerns, image, href: `/service/${id}`,
  }));

  d.doctors = c.doctors.map((doc) => ({
    id: doc.id,
    name: doc.name,
    role: `${doc.role} · ${doc.credential}`,
    education: [...doc.education, ...doc.training],
    career: doc.career,
    publications: doc.society,
    specialties: splitList(doc.fields),
    philosophy: doc.intro[0],
    image: doc.image,
    href: `/about/doctors/${doc.id}`,
    imageAlt: doc.alt,
  }));

  d.clinic.doctors = c.doctors.map((doc) => ({
    role: doc.role,
    name: doc.name,
    credential: doc.credential,
    specialty: doc.specialty,
    career: [...doc.training.slice(-1), ...doc.career],
  }));
  d.clinic.hours = c.footer.hoursRows.map((row) => ({ term: row.term, detail: row.time }));
  const terms = c.home.info.visit.terms;
  d.clinic.location = [
    { term: terms.location, detail: `${c.site.address}, ${c.site.addressDetail} · ${c.site.transit}` },
    { term: terms.parking, detail: c.site.parking },
    { term: terms.lunch, detail: c.site.lunch },
    { term: terms.booking, detail: c.home.info.visit.booking },
  ];
  d.clinic.features = c.clinicFeatures;
  d.clinic.safety = c.clinicSafety.map((title) => ({ title }));
  d.clinic.followUp = c.followUp;

  d.posts = c.posts.map((post) => ({ ...post, href: `/blog/${post.id}` }));

  d.faq.heading = c.faqIntro.heading;
  d.faq.description = c.faqIntro.description;
  d.faq.groups = [
    { id: "consultation", label: c.faqGroups.consultation, items: c.homeFaq },
    { id: "eye", label: c.faqGroups.eye, items: c.eyeFaq },
  ];

  Object.assign(d.aboutMedical, c.aboutMedical);
  d.clinicEssentials = c.clinicEssentials;
  Object.assign(d.home.team, { heading: c.homeTeam.heading, description: c.homeTeam.description });
  Object.assign(d.home.quick, { heading: c.home.care.heading, description: c.home.care.description });
  Object.assign(d.home.location, c.location);
  d.home.blog.heading = c.home.columns.heading;

  d.dg = {
    labels: c.labels,
    site: { legalName: c.site.legalName, lunch: c.site.lunch, transit: c.site.transit },
    hours: c.hours,
    today: c.today,
    home: c.home,
    footer: c.footer,
    doctors: c.doctors,
    doctorsPage: c.doctorsPage,
    categoryAlts: c.categories.map((cat) => cat.alt),
    eye: c.eye,
  };

  fs.writeFileSync(file, `${JSON.stringify(d, null, 2)}\n`);
  console.log(`updated ${locale}`);
}
