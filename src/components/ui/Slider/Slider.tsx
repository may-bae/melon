import { useCallback, useId, useRef, useState } from "react";

export interface SliderProps {
  /** 현재 값 (controlled) */
  value?: number;
  /** 초기값 (uncontrolled) */
  defaultValue?: number;
  /** 최솟값 */
  min?: number;
  /** 최댓값 */
  max?: number;
  /** 스텝 단위 */
  step?: number;
  /** 비활성화 상태 */
  disabled?: boolean;
  /** 값 레이블 표시 여부 */
  showValue?: boolean;
  /** 접근성 레이블 */
  label?: string;
  /** 값 변경 핸들러 */
  onChange?: (value: number) => void;
  /** 추가 CSS 클래스 */
  className?: string;
}

export function Slider({
  value: controlledValue,
  defaultValue = 0,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  showValue = false,
  label,
  onChange,
  className,
}: SliderProps) {
  const id = useId();
  const isControlled = controlledValue !== undefined;

  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = isControlled ? controlledValue : internalValue;

  const trackRef = useRef<HTMLDivElement>(null);

  const clamp = (v: number) =>
    Math.min(max, Math.max(min, Math.round(v / step) * step));

  const percentage = max === min ? 0 : ((value - min) / (max - min)) * 100;

  const handleChange = useCallback(
    (newValue: number) => {
      const clamped = clamp(newValue);
      if (!isControlled) {
        setInternalValue(clamped);
      }
      onChange?.(clamped);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isControlled, onChange, min, max, step],
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleChange(Number(e.target.value));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    let newValue = value;
    switch (e.key) {
      case "ArrowRight":
      case "ArrowUp":
        e.preventDefault();
        newValue = clamp(value + step);
        break;
      case "ArrowLeft":
      case "ArrowDown":
        e.preventDefault();
        newValue = clamp(value - step);
        break;
      case "Home":
        e.preventDefault();
        newValue = min;
        break;
      case "End":
        e.preventDefault();
        newValue = max;
        break;
      default:
        return;
    }
    handleChange(newValue);
  };

  return (
    <div
      className={className}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-xxs)",
        width: "100%",
      }}
    >
      {(label || showValue) && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {label && (
            <label
              htmlFor={id}
              style={{
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-b2-size)",
                fontWeight: "var(--text-b2-weight)",
                lineHeight: "var(--text-b2-line-height)",
                color: disabled
                  ? "var(--color-text-disabled)"
                  : "var(--color-text-primary-black)",
              }}
            >
              {label}
            </label>
          )}
          {showValue && (
            <span
              aria-live="polite"
              style={{
                fontFamily: "var(--font-family)",
                fontSize: "var(--text-b2-size)",
                fontWeight: "var(--text-b2-weight)",
                lineHeight: "var(--text-b2-line-height)",
                color: disabled
                  ? "var(--color-text-disabled)"
                  : "var(--color-text-accent)",
                marginLeft: "auto",
              }}
            >
              {value}
            </span>
          )}
        </div>
      )}

      <div
        ref={trackRef}
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          height: "20px",
          width: "100%",
        }}
      >
        {/* Track background */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            height: "4px",
            borderRadius: "var(--radius-full)",
            backgroundColor: disabled
              ? "var(--color-border-disabled)"
              : "var(--color-border-default)",
            overflow: "hidden",
          }}
        >
          {/* Track fill */}
          <div
            style={{
              height: "100%",
              width: `${percentage}%`,
              borderRadius: "var(--radius-full)",
              backgroundColor: disabled
                ? "var(--color-border-disabled)"
                : "var(--color-surface-accent)",
              transition: "width 0.1s ease",
            }}
          />
        </div>

        {/* Native range input (invisible but handles interaction) */}
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          disabled={disabled}
          aria-label={label}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            opacity: 0,
            cursor: disabled ? "not-allowed" : "pointer",
            zIndex: 1,
            margin: 0,
            padding: 0,
          }}
        />

        {/* Thumb */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: `calc(${percentage}% - 10px)`,
            width: "20px",
            height: "20px",
            borderRadius: "var(--radius-full)",
            backgroundColor: disabled
              ? "var(--color-border-disabled)"
              : "var(--color-surface-accent)",
            boxShadow: "var(--shadow-small)",
            transition: "left 0.1s ease",
            pointerEvents: "none",
            flexShrink: 0,
          }}
        />
      </div>
    </div>
  );
}
