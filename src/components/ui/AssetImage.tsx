import { assetExists } from "@/lib/assets";
import { ImageFrame, type ImageFrameProps } from "./ImageFrame";
import { MagneticImage } from "./MagneticImage";

type Props = Omit<ImageFrameProps, "ready"> & { magnetic?: boolean };

/**
 * 서버 컴포넌트용 이미지 슬롯. 파일 존재 여부를 빌드 시점에 확인한다.
 * 파일이 없으면 자리 표시 없이 아무것도 그리지 않는다(AGENTS.md 2. 사진).
 */
export function AssetImage({ magnetic = false, ...props }: Props) {
  const ready = assetExists(props.src);
  if (!ready) return null;
  const image = <ImageFrame {...props} ready={ready} />;
  return magnetic && ready ? <MagneticImage>{image}</MagneticImage> : image;
}
