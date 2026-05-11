import { useState } from "react";
import { Icon } from "../Icon";

export interface PlayOverlayProps {
  /** 표시 상태 (지정 시 hover 자동 감지 대신 강제 적용) */
  state?: "default" | "hover";
  onClick?: () => void;
  "aria-label"?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function PlayOverlay({
  state,
  onClick,
  "aria-label": ariaLabel = "재생",
  className,
  style,
}: PlayOverlayProps) {
  const [isHovering, setIsHovering] = useState(false);
  const isHover = state === "hover" || (state === undefined && isHovering);

  const accentColor = isHover
    ? "var(--color-border-secondary)"
    : "var(--color-white-100)";

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      className={className}
      style={{
        width: "37px",
        height: "37px",
        borderRadius: "var(--radius-full)",
        border: `1px solid ${accentColor}`,
        background: "transparent",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        padding: 0,
        color: accentColor,
        transition: "border-color 0.2s ease, color 0.2s ease",
        flexShrink: 0,
        ...style,
      }}
      onClick={onClick}
      onMouseEnter={() => state === undefined && setIsHovering(true)}
      onMouseLeave={() => state === undefined && setIsHovering(false)}
    >
      <Icon name="play" size="sm" />
    </button>
  );
}
