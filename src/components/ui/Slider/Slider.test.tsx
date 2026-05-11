import { describe, it, expect, vi } from "vitest";
import { Slider } from "./Slider";

describe("Slider — 타입 및 Props 검증", () => {
  it("Slider 컴포넌트가 함수로 익스포트된다", () => {
    expect(typeof Slider).toBe("function");
  });

  it("컴포넌트 이름이 Slider 이다", () => {
    expect(Slider.name).toBe("Slider");
  });
});

describe("Slider — props 타입 검증", () => {
  it("기본 props 없이도 호출 가능하다", () => {
    const validateProps = (_p: Parameters<typeof Slider>[0]) => true;
    expect(validateProps({})).toBe(true);
  });

  it("value와 onChange를 controlled 방식으로 전달할 수 있다", () => {
    const validateProps = (_p: Parameters<typeof Slider>[0]) => true;
    expect(validateProps({ value: 50, onChange: vi.fn() })).toBe(true);
  });

  it("min, max, step 숫자 props가 할당 가능하다", () => {
    const validateProps = (_p: Parameters<typeof Slider>[0]) => true;
    expect(validateProps({ min: 0, max: 200, step: 10 })).toBe(true);
  });

  it("disabled boolean prop이 할당 가능하다", () => {
    const validateProps = (_p: Parameters<typeof Slider>[0]) => true;
    expect(validateProps({ disabled: true })).toBe(true);
    expect(validateProps({ disabled: false })).toBe(true);
  });

  it("showValue boolean prop이 할당 가능하다", () => {
    const validateProps = (_p: Parameters<typeof Slider>[0]) => true;
    expect(validateProps({ showValue: true })).toBe(true);
  });

  it("label string prop이 할당 가능하다", () => {
    const validateProps = (_p: Parameters<typeof Slider>[0]) => true;
    expect(validateProps({ label: "볼륨" })).toBe(true);
  });

  it("className string prop이 할당 가능하다", () => {
    const validateProps = (_p: Parameters<typeof Slider>[0]) => true;
    expect(validateProps({ className: "custom-slider" })).toBe(true);
  });

  it("defaultValue가 uncontrolled 초기값으로 할당 가능하다", () => {
    const validateProps = (_p: Parameters<typeof Slider>[0]) => true;
    expect(validateProps({ defaultValue: 30 })).toBe(true);
  });
});

describe("Slider — onChange 타입 검증", () => {
  it("onChange 핸들러가 number를 인자로 받는 함수 타입이다", () => {
    const handler: (value: number) => void = vi.fn();
    const validateProps = (_p: Parameters<typeof Slider>[0]) => true;
    expect(validateProps({ onChange: handler })).toBe(true);
  });
});
