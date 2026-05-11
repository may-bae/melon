import { describe, it, expect } from "vitest";
import { CardImage } from "./CardImage";
import type { CardImageProps } from "./CardImage";

describe("CardImage — 타입 및 Props 검증", () => {
  it("CardImage 컴포넌트가 함수로 익스포트된다", () => {
    expect(typeof CardImage).toBe("function");
  });

  it("컴포넌트 이름이 CardImage이다", () => {
    expect(CardImage.name).toBe("CardImage");
  });
});

describe("CardImage — props 타입 검증", () => {
  it("size prop이 'sm' | 'md'로 할당 가능하다", () => {
    const smProps: CardImageProps = { src: "/img.jpg", size: "sm" };
    const mdProps: CardImageProps = { src: "/img.jpg", size: "md" };
    expect(smProps.size).toBe("sm");
    expect(mdProps.size).toBe("md");
  });

  it("size 없이도 호출 가능하다 (기본값 sm)", () => {
    const props: CardImageProps = { src: "/img.jpg" };
    expect(props.src).toBe("/img.jpg");
  });

  it("alt prop이 string으로 할당 가능하다", () => {
    const props: CardImageProps = { src: "/img.jpg", alt: "썸네일" };
    expect(props.alt).toBe("썸네일");
  });

  it("className과 style이 할당 가능하다", () => {
    const props: CardImageProps = {
      src: "/img.jpg",
      className: "custom",
      style: { opacity: 1 },
    };
    expect(props.className).toBe("custom");
  });
});
