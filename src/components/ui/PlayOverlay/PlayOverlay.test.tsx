import { describe, it, expect, vi } from "vitest";
import { PlayOverlay } from "./PlayOverlay";

describe("PlayOverlay — 타입 및 Props 검증", () => {
  it("PlayOverlay 컴포넌트가 함수로 익스포트된다", () => {
    expect(typeof PlayOverlay).toBe("function");
  });

  it("컴포넌트 이름이 PlayOverlay이다", () => {
    expect(PlayOverlay.name).toBe("PlayOverlay");
  });
});

describe("PlayOverlay — props 타입 검증", () => {
  it("state prop이 'default' | 'hover'로 할당 가능하다", () => {
    const validate = (_p: Parameters<typeof PlayOverlay>[0]) => true;
    expect(validate({ state: "default" })).toBe(true);
    expect(validate({ state: "hover" })).toBe(true);
  });

  it("state 없이도 호출 가능하다 (선택적)", () => {
    const validate = (_p: Parameters<typeof PlayOverlay>[0]) => true;
    expect(validate({})).toBe(true);
  });

  it("onClick 핸들러가 할당 가능하다", () => {
    const validate = (_p: Parameters<typeof PlayOverlay>[0]) => true;
    expect(validate({ onClick: vi.fn() })).toBe(true);
  });

  it("aria-label이 string으로 할당 가능하다", () => {
    const validate = (_p: Parameters<typeof PlayOverlay>[0]) => true;
    expect(validate({ "aria-label": "재생" })).toBe(true);
  });
});
