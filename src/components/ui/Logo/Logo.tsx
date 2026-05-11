import logoSrc from "../../../assets/logo-melon.png";

export interface LogoProps {
  /** 대체 텍스트 */
  alt?: string;
  /** 너비 (기본값: 130px) */
  width?: number | string;
  /** 높이 (기본값: 36px) */
  height?: number | string;
  /** 추가 CSS 클래스 */
  className?: string;
  /** 추가 인라인 스타일 */
  style?: React.CSSProperties;
}

export function Logo({
  alt = "Melon",
  width = 130,
  height = 36,
  className,
  style,
}: LogoProps) {
  return (
    <img
      src={logoSrc}
      alt={alt}
      width={width}
      height={height}
      className={className}
      style={{
        display: "block",
        objectFit: "contain",
        ...style,
      }}
    />
  );
}
