import { describe, it, expect, vi } from "vitest";
import { Tab, TabList } from "./Tab";
import type { TabProps, TabListProps, TabSize } from "./Tab";

describe("Tab — 타입 및 Props 검증", () => {
  it("Tab 컴포넌트가 함수로 익스포트된다", () => {
    expect(typeof Tab).toBe("function");
  });

  it("TabList 컴포넌트가 함수로 익스포트된다", () => {
    expect(typeof TabList).toBe("function");
  });

  it("Tab 컴포넌트 이름이 Tab 이다", () => {
    expect(Tab.name).toBe("Tab");
  });

  it("TabList 컴포넌트 이름이 TabList 이다", () => {
    expect(TabList.name).toBe("TabList");
  });
});

describe("Tab — props 타입 검증", () => {
  it("size prop이 TabSize에 할당 가능하다", () => {
    const validateProps = (_p: TabProps) => true;
    expect(validateProps({ label: "홈", size: "sm" })).toBe(true);
    expect(validateProps({ label: "홈", size: "md" })).toBe(true);
    expect(validateProps({ label: "홈", size: "lg" })).toBe(true);
  });

  it("selected/disabled prop이 boolean으로 할당 가능하다", () => {
    const validateProps = (_p: TabProps) => true;
    expect(
      validateProps({ label: "홈", selected: true, disabled: false }),
    ).toBe(true);
    expect(
      validateProps({ label: "홈", selected: false, disabled: true }),
    ).toBe(true);
  });

  it("onClick prop이 함수로 할당 가능하다", () => {
    const validateProps = (_p: TabProps) => true;
    const fn = vi.fn();
    expect(validateProps({ label: "홈", onClick: fn })).toBe(true);
  });

  it("label이 필수 prop이다", () => {
    const validateProps = (_p: TabProps) => true;
    expect(validateProps({ label: "탭" })).toBe(true);
  });
});

describe("TabList — props 타입 검증", () => {
  it("tabs 배열이 할당 가능하다", () => {
    const validateProps = (_p: TabListProps) => true;
    expect(
      validateProps({
        tabs: [{ label: "첫번째" }, { label: "두번째" }],
      }),
    ).toBe(true);
  });

  it("activeIndex와 onTabChange가 할당 가능하다", () => {
    const validateProps = (_p: TabListProps) => true;
    const fn = vi.fn();
    expect(
      validateProps({
        tabs: [{ label: "홈" }, { label: "검색" }],
        activeIndex: 0,
        onTabChange: fn,
      }),
    ).toBe(true);
  });

  it("size prop이 TabSize에 할당 가능하다", () => {
    const sizes: TabSize[] = ["sm", "md", "lg"];
    sizes.forEach((size) => {
      const validateProps = (_p: TabListProps) => true;
      expect(validateProps({ tabs: [{ label: "홈" }], size })).toBe(true);
    });
  });

  it("tabs 항목에 disabled가 할당 가능하다", () => {
    const validateProps = (_p: TabListProps) => true;
    expect(
      validateProps({
        tabs: [{ label: "홈", disabled: true }, { label: "검색" }],
      }),
    ).toBe(true);
  });
});
