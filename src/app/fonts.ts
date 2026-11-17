import { Montserrat, Noto_Sans_JP, Noto_Sans_KR, Noto_Sans_SC } from "next/font/google";

// 국내 성형외과 사이트(온리프 포함 비교 6곳)에서 가장 흔한 조합:
// 한글·본문·제목은 Noto Sans KR, 영문 표시용은 Montserrat.
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

const sansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-sans-kr",
  display: "swap",
});

const sansSc = Noto_Sans_SC({
  weight: ["300", "400", "500", "700"],
  variable: "--font-sans-sc",
  display: "swap",
  preload: false,
});

const sansJp = Noto_Sans_JP({
  weight: ["300", "400", "500", "700"],
  variable: "--font-sans-jp",
  display: "swap",
  preload: false,
});

export const fontVariables = `${montserrat.variable} ${sansKr.variable} ${sansSc.variable} ${sansJp.variable}`;
