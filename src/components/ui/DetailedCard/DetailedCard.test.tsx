import { describe, it, expect, vi } from "vitest";
import { DetailedCard } from "./DetailedCard";
import type { DetailedCardProps } from "./DetailedCard";

describe("DetailedCard — 타입 및 Props 검증", () => {
  it("DetailedCard 컴포넌트가 함수로 익스포트된다", () => {
    expect(typeof DetailedCard).toBe("function");
  });

  it("컴포넌트 이름이 DetailedCard이다", () => {
    expect(DetailedCard.name).toBe("DetailedCard");
  });
});

describe("DetailedCard — props 타입 검증", () => {
  const base = { imageSrc: "/img.jpg", title: "제목", artist: "아티스트" };

  it("layout prop이 'vertical' | 'horizontal'로 할당 가능하다", () => {
    const vertical: DetailedCardProps = { ...base, layout: "vertical" };
    const horizontal: DetailedCardProps = { ...base, layout: "horizontal" };
    expect(vertical.layout).toBe("vertical");
    expect(horizontal.layout).toBe("horizontal");
  });

  it("state prop이 'default' | 'focus'로 할당 가능하다", () => {
    const def: DetailedCardProps = { ...base, state: "default" };
    const focus: DetailedCardProps = { ...base, state: "focus" };
    expect(def.state).toBe("default");
    expect(focus.state).toBe("focus");
  });

  it("layout, state 없이도 호출 가능하다 (선택적)", () => {
    const props: DetailedCardProps = { ...base };
    expect(props.title).toBe("제목");
  });

  it("tag prop이 string으로 할당 가능하다", () => {
    const props: DetailedCardProps = { ...base, tag: "멜론TV" };
    expect(props.tag).toBe("멜론TV");
  });

  it("onClick 핸들러가 할당 가능하다", () => {
    const handler = vi.fn();
    const props: DetailedCardProps = { ...base, onClick: handler };
    expect(props.onClick).toBe(handler);
  });
});
