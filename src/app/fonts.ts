// Pretendard JP 가변 글꼴(한국어·영어·일본어)을 직접 호스팅한다.
// 동적 서브셋이라 페이지에 쓰인 글자 묶음만 내려받는다. 중국어는 globals.css에서 시스템 글꼴로 대체한다.
import "pretendard-jp/dist/web/variable/pretendardvariable-jp-dynamic-subset.css";
// 섹션 제목 위 영문 이름표용 Oswald. 라틴 글자 500 하나만 불러온다.
import "@fontsource/oswald/latin-500.css";
