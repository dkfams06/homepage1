// Pretendard JP 가변 글꼴(한국어·영어·일본어)을 직접 호스팅한다.
// 동적 서브셋이라 페이지에 쓰인 글자 묶음만 내려받는다. 중국어는 globals.css에서 시스템 글꼴로 대체한다.
import "pretendard-jp/dist/web/variable/pretendardvariable-jp-dynamic-subset.css";
// 제목용 세리프. H1·H2에만 쓰므로 500·600 두 굵기만 불러온다(유니코드 범위별로 나뉘어 필요한 글자만 받는다).
import "@fontsource/noto-serif-kr/500.css";
import "@fontsource/noto-serif-kr/600.css";
