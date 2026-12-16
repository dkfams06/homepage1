/**
 * 아이콘은 이 파일에서만 가져온다. AGENTS.md 3. 부품 — 아이콘 세트는 하나.
 * - 화면 아이콘: Feather(react-icons/fi). 선 아이콘 한 종류로 통일한다.
 * - 서비스 로고: Simple Icons(react-icons/si). 카카오·네이버처럼 공식 모양을 써야 하는 로고에만 쓴다.
 * 다른 파일에서 react-icons를 직접 import하면 lint가 막는다(eslint.config.mjs).
 */
export {
  FiArrowUpRight,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiChevronUp,
  FiClock,
  FiFileText,
  FiGrid,
  FiLayers,
  FiMapPin,
  FiMessageSquare,
  FiPause,
  FiPhone,
  FiPlay,
  FiPlus,
  FiRefreshCw,
  FiSearch,
  FiUsers,
  FiX,
} from "react-icons/fi";
export { SiInstagram, SiKakaotalk, SiNaver, SiWhatsapp } from "react-icons/si";

/** 아이콘 크기 단계(px). 컴포넌트에서 숫자를 직접 쓰지 않고 이 값을 쓴다. */
export const iconSize = { sm: 16, md: 20, lg: 24 } as const;
