import React from "react";

export type TabSize = "sm" | "md" | "lg";

export interface TabProps {
  /** 탭 레이블 텍스트 */
  label: string;
  /** 아이콘 (md/lg 사이즈에서만 표시) */
  icon?: React.ReactNode;
  /** 아이콘 표시 여부 */
  showIcon?: boolean;
  /** 탭 크기 */
  size?: TabSize;
  /** 선택(활성화) 상태 */
  selected?: boolean;
  /** 비활성화 상태 */
  disabled?: boolean;
  /** 클릭 핸들러 */
  onClick?: () => void;
  /** 추가 CSS 클래스 */
  className?: string;
}

export interface TabListItem {
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface TabListProps {
  /** 탭 목록 */
  tabs: TabListItem[];
  /** 탭 크기 */
  size?: TabSize;
  /** 현재 활성 탭 인덱스 */
  activeIndex?: number;
  /** 탭 변경 핸들러 */
  onTabChange?: (index: number) => void;
  /** 추가 CSS 클래스 */
  className?: string;
}

function getColor(
  size: TabSize,
  selected: boolean,
  disabled: boolean,
  hovered: boolean,
): string {
  if (disabled) {
    return size === "md"
      ? "var(--color-grey-300)"
      : "var(--color-text-disabled)";
  }
  if (size === "lg") {
    return selected || hovered
      ? "var(--color-text-accent)"
      : "var(--color-text-grey)";
  }
  if (size === "md") {
    if (selected) return "var(--color-primary-700)";
    if (hovered) return "var(--color-primary-500)";
    return "var(--color-grey-700)";
  }
  // sm
  if (selected || hovered) return "var(--color-text-primary-black)";
  return "var(--color-grey-700)";
}

export function Tab({
  label,
  icon,
  showIcon = true,
  size = "lg",
  selected = false,
  disabled = false,
  onClick,
  className,
}: TabProps) {
  const [hovered, setHovered] = React.useState(false);
  const color = getColor(size, selected, disabled, hovered);

  const handleMouseEnter = () => {
    if (!disabled) setHovered(true);
  };
  const handleMouseLeave = () => setHovered(false);
  const handleClick = () => {
    if (!disabled) onClick?.();
  };

  const containerStyle: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    background: "none",
    border: "none",
    padding: 0,
    cursor: disabled ? "not-allowed" : "pointer",
    color,
    fontFamily: "var(--font-family)",
    fontWeight: 700,
    whiteSpace: "nowrap",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
  };

  if (size === "lg") {
    Object.assign(containerStyle, {
      gap: "4px",
      padding: "14px 6px",
      fontSize: "var(--font-size-17)",
      lineHeight: "var(--line-height-28)",
      boxShadow: selected
        ? "inset 0 -1.5px 0 var(--color-border-accent)"
        : "none",
    });
  } else if (size === "md") {
    Object.assign(containerStyle, {
      gap: "var(--spacing-xxs)",
      padding: "10px",
      fontSize: "var(--font-size-13)",
      lineHeight: "var(--line-height-16)",
    });
  } else {
    Object.assign(containerStyle, {
      padding: "0 2px",
      height: "20px",
      fontSize: "var(--font-size-13)",
      lineHeight: "var(--line-height-16)",
      boxShadow: selected ? "inset 0 -1px 0 var(--color-border-grey)" : "none",
    });
  }

  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      aria-disabled={disabled}
      style={containerStyle}
      className={className}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      {showIcon && icon && size !== "sm" && (
        <span
          aria-hidden
          style={{
            display: "inline-flex",
            width: 20,
            height: 20,
            flexShrink: 0,
            color,
          }}
        >
          {icon}
        </span>
      )}
      {label}
    </button>
  );
}

export function TabList({
  tabs,
  size = "sm",
  activeIndex = 0,
  onTabChange,
  className,
}: TabListProps) {
  const dividerStyle: React.CSSProperties = {
    width: 1,
    height: 8,
    backgroundColor:
      size === "md" || size === "lg"
        ? "var(--color-grey-200)"
        : "var(--color-grey-300)",
    flexShrink: 0,
  };

  return (
    <div
      role="tablist"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--spacing-xs)",
      }}
      className={className}
    >
      {tabs.map((tab, i) => (
        <React.Fragment key={i}>
          {i > 0 && <div aria-hidden style={dividerStyle} />}
          <Tab
            label={tab.label}
            icon={tab.icon}
            showIcon={i === activeIndex}
            size={size}
            selected={i === activeIndex}
            disabled={tab.disabled}
            onClick={() => onTabChange?.(i)}
          />
        </React.Fragment>
      ))}
    </div>
  );
}
