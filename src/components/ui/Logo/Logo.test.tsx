import { describe, it, expect } from "vitest";
import { Logo } from "./Logo";

describe("Logo — 타입 및 Props 검증", () => {
  it("Logo 컴포넌트가 함수로 익스포트된다", () => {
    expect(typeof Logo).toBe("function");
  });

  it("컴포넌트 이름이 Logo 이다", () => {
    expect(Logo.name).toBe("Logo");
  });
});

describe("Logo — props 타입 검증", () => {
  it("alt prop이 string으로 할당 가능하다", () => {
    const validateProps = (_p: Parameters<typeof Logo>[0]) => true;
    expect(validateProps({ alt: "Melon 로고" })).toBe(true);
  });

  it("width와 height가 number 또는 string으로 할당 가능하다", () => {
    const validateProps = (_p: Parameters<typeof Logo>[0]) => true;
    expect(validateProps({ width: 130, height: 36 })).toBe(true);
    expect(validateProps({ width: "130px", height: "36px" })).toBe(true);
  });

  it("모든 props 없이도 호출 가능하다 (기본값 있음)", () => {
    const validateProps = (_p: Parameters<typeof Logo>[0]) => true;
    expect(validateProps({})).toBe(true);
  });
});
