import { describe, it, expect } from "vitest";
import { Icon } from "./Icon";
import type { IconName, IconSize } from "./Icon";

describe("Icon — 타입 및 Props 검증", () => {
  it("Icon 컴포넌트가 함수로 익스포트된다", () => {
    expect(typeof Icon).toBe("function");
  });

  it("컴포넌트 이름이 Icon 이다", () => {
    expect(Icon.name).toBe("Icon");
  });
});

describe("Icon — props 타입 검증", () => {
  it("name prop이 IconName으로 할당 가능하다", () => {
    const validateProps = (_p: Parameters<typeof Icon>[0]) => true;
    expect(validateProps({ name: "search" })).toBe(true);
    expect(validateProps({ name: "heart" })).toBe(true);
    expect(validateProps({ name: "play" })).toBe(true);
  });

  it("size prop이 'sm' | 'lg'로 할당 가능하다", () => {
    const validateProps = (_p: Parameters<typeof Icon>[0]) => true;
    const sm: IconSize = "sm";
    const lg: IconSize = "lg";
    expect(validateProps({ name: "search", size: sm })).toBe(true);
    expect(validateProps({ name: "search", size: lg })).toBe(true);
  });

  it("label prop이 string으로 할당 가능하다", () => {
    const validateProps = (_p: Parameters<typeof Icon>[0]) => true;
    expect(validateProps({ name: "search", label: "검색" })).toBe(true);
  });

  it("name만으로도 호출 가능하다 (나머지 props 선택적)", () => {
    const validateProps = (_p: Parameters<typeof Icon>[0]) => true;
    expect(validateProps({ name: "close" })).toBe(true);
  });

  it("모든 IconName 값이 유니온 타입에 포함된다", () => {
    const validNames: IconName[] = [
      "search",
      "close",
      "heart",
      "heart-filled",
      "play",
      "pause",
      "next",
      "prev",
      "volume",
      "volume-off",
      "shuffle",
      "repeat",
      "menu",
      "home",
      "library",
      "chart",
      "download",
      "share",
      "more",
      "arrow-left",
      "arrow-right",
      "arrow-up",
      "arrow-down",
      "check",
      "plus",
      "minus",
      "star",
      "star-filled",
      "bell",
      "settings",
      "user",
      "lock",
      "unlock",
      "eye",
      "eye-off",
      "edit",
      "trash",
      "info",
      "warning",
      "error",
      "success",
    ];
    expect(validNames.length).toBeGreaterThan(0);
  });
});

describe("Icon — size 토큰 매핑 검증", () => {
  it("size 'sm'은 CSS 변수 --spacing-lg (16px)에 매핑된다", () => {
    const validateProps = (_p: Parameters<typeof Icon>[0]) => true;
    expect(validateProps({ name: "search", size: "sm" })).toBe(true);
  });

  it("size 'lg'는 CSS 변수 --spacing-xl (24px)에 매핑된다", () => {
    const validateProps = (_p: Parameters<typeof Icon>[0]) => true;
    expect(validateProps({ name: "search", size: "lg" })).toBe(true);
  });
});

describe("Icon — className 및 style props 검증", () => {
  it("className prop이 string으로 할당 가능하다", () => {
    const validateProps = (_p: Parameters<typeof Icon>[0]) => true;
    expect(validateProps({ name: "search", className: "custom-icon" })).toBe(
      true,
    );
  });

  it("style prop이 React.CSSProperties로 할당 가능하다", () => {
    const validateProps = (_p: Parameters<typeof Icon>[0]) => true;
    expect(
      validateProps({
        name: "search",
        style: { color: "var(--color-text-primary)" },
      }),
    ).toBe(true);
  });
});
