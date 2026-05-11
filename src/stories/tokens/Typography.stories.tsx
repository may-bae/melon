import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";

/* ── 타입 ───────────────────────────────────────── */
interface TextStyleRowProps {
  name: string;
  sizeVar: string;
  weightVar: string;
  lineHeightVar: string;
  sizePx: string;
  weight: string;
  lineHeightPx: string;
  label: string;
  sample?: string;
}

interface FontScaleRowProps {
  variable: string;
  px: number;
}

/* ── 텍스트 스타일 정의 ──────────────────────────── */
const TEXT_STYLES: TextStyleRowProps[] = [
  {
    name: "H1",
    sizeVar: "--text-h1-size",
    weightVar: "--text-h1-weight",
    lineHeightVar: "--text-h1-line-height",
    sizePx: "17px",
    weight: "700 Bold",
    lineHeightPx: "28px",
    label: "Heading 1",
    sample: "H1. Headline — 멜론 디자인 시스템",
  },
  {
    name: "H2",
    sizeVar: "--text-h2-size",
    weightVar: "--text-h2-weight",
    lineHeightVar: "--text-h2-line-height",
    sizePx: "15px",
    weight: "700 Bold",
    lineHeightPx: "18px",
    label: "Heading 2",
    sample: "H2. Headline — 섹션 제목",
  },
  {
    name: "S1",
    sizeVar: "--text-s1-size",
    weightVar: "--text-s1-weight",
    lineHeightVar: "--text-s1-line-height",
    sizePx: "15px",
    weight: "600 SemiBold",
    lineHeightPx: "20px",
    label: "Subtitle 1",
    sample: "S1. Subtitle — 부제목",
  },
  {
    name: "B1",
    sizeVar: "--text-b1-size",
    weightVar: "--text-b1-weight",
    lineHeightVar: "--text-b1-line-height",
    sizePx: "13px",
    weight: "700 Bold",
    lineHeightPx: "20px",
    label: "Body 1 Bold",
    sample: "B1. Body — 강조 본문",
  },
  {
    name: "B2",
    sizeVar: "--text-b2-size",
    weightVar: "--text-b2-weight",
    lineHeightVar: "--text-b2-line-height",
    sizePx: "13px",
    weight: "400 Regular",
    lineHeightPx: "16px",
    label: "Body 2",
    sample: "B2. Body — 기본 본문 텍스트입니다.",
  },
  {
    name: "B3",
    sizeVar: "--text-b3-size",
    weightVar: "--text-b3-weight",
    lineHeightVar: "--text-b3-line-height",
    sizePx: "12px",
    weight: "700 Bold",
    lineHeightPx: "16px",
    label: "Body 3 Bold",
    sample: "B3. Body — 소형 강조 텍스트",
  },
  {
    name: "B4",
    sizeVar: "--text-b4-size",
    weightVar: "--text-b4-weight",
    lineHeightVar: "--text-b4-line-height",
    sizePx: "12px",
    weight: "400 Regular",
    lineHeightPx: "16px",
    label: "Body 4",
    sample: "B4. Body — 소형 본문",
  },
  {
    name: "C1",
    sizeVar: "--text-c1-size",
    weightVar: "--text-c1-weight",
    lineHeightVar: "--text-c1-line-height",
    sizePx: "10px",
    weight: "400 Regular",
    lineHeightPx: "18px",
    label: "Caption 1",
    sample: "C1. Caption — 캡션 텍스트",
  },
  {
    name: "C2",
    sizeVar: "--text-c2-size",
    weightVar: "--text-c2-weight",
    lineHeightVar: "--text-c2-line-height",
    sizePx: "10px",
    weight: "600 SemiBold",
    lineHeightPx: "13px",
    label: "Caption 2 SemiBold",
    sample: "C2. Caption — 강조 캡션",
  },
  {
    name: "C3",
    sizeVar: "--text-c3-size",
    weightVar: "--text-c3-weight",
    lineHeightVar: "--text-c3-line-height",
    sizePx: "10px",
    weight: "400 Regular",
    lineHeightPx: "13px",
    label: "Caption 3",
    sample: "C3. Caption — 작은 캡션",
  },
];

const BUTTON_STYLES = [
  {
    name: "Button Medium",
    sizeVar: "--text-btn-medium-size",
    weightVar: "--text-btn-medium-weight",
    sizePx: "14px",
    weight: "400 Regular",
    lineHeightPx: "Auto",
    letterSpacing: "normal",
    sample: "Button — Medium",
  },
  {
    name: "Button Small",
    sizeVar: "--text-btn-small-size",
    weightVar: "--text-btn-small-weight",
    sizePx: "10px",
    weight: "400 Regular",
    lineHeightPx: "18px",
    letterSpacing: "-0.5px",
    sample: "Button — Small",
  },
];

/* ── Table Story ─────────────────────────────────── */
function TypeScaleTable() {
  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        padding: 32,
        maxWidth: 900,
      }}
    >
      <h2
        style={{
          fontSize: 20,
          fontWeight: 700,
          marginBottom: 8,
          color: "#111",
        }}
      >
        Typography Scale
      </h2>
      <p style={{ fontSize: 13, color: "#666", marginBottom: 32 }}>
        Typeface: <code>Pretendard</code> · CSS var: <code>--font-family</code>
      </p>

      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr style={{ background: "#f9f9f9", borderBottom: "1px solid #eee" }}>
            {[
              "스타일",
              "용도",
              "Size",
              "Weight",
              "Line Height",
              "미리보기",
            ].map((h) => (
              <th
                key={h}
                style={{
                  padding: "10px 12px",
                  textAlign: "left",
                  fontSize: 11,
                  color: "#666",
                  fontWeight: 600,
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {TEXT_STYLES.map((ts) => (
            <tr
              key={ts.name}
              data-testid={`text-style-${ts.name.toLowerCase()}`}
              style={{ borderBottom: "1px solid #f5f5f5" }}
            >
              <td style={{ padding: "14px 12px" }}>
                <span
                  style={{
                    fontSize: 11,
                    fontFamily: "monospace",
                    background: "#f0f0f0",
                    padding: "2px 6px",
                    borderRadius: 4,
                  }}
                >
                  {ts.name}
                </span>
              </td>
              <td style={{ padding: "14px 12px", fontSize: 11, color: "#666" }}>
                {ts.label}
              </td>
              <td
                style={{
                  padding: "14px 12px",
                  fontSize: 11,
                  fontFamily: "monospace",
                  color: "#555",
                }}
              >
                {ts.sizePx}
              </td>
              <td style={{ padding: "14px 12px", fontSize: 11, color: "#555" }}>
                {ts.weight}
              </td>
              <td
                style={{
                  padding: "14px 12px",
                  fontSize: 11,
                  fontFamily: "monospace",
                  color: "#555",
                }}
              >
                {ts.lineHeightPx}
              </td>
              <td style={{ padding: "14px 12px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-family, Pretendard)",
                    fontSize: `var(${ts.sizeVar})`,
                    fontWeight:
                      `var(${ts.weightVar})` as React.CSSProperties["fontWeight"],
                    lineHeight: `var(${ts.lineHeightVar})`,
                    color: "#111",
                    display: "block",
                  }}
                >
                  {ts.sample}
                </span>
              </td>
            </tr>
          ))}
          {BUTTON_STYLES.map((bs) => (
            <tr
              key={bs.name}
              data-testid={`text-style-${bs.name.toLowerCase().replace(" ", "-")}`}
              style={{
                borderBottom: "1px solid #f5f5f5",
                background: "#fffdf0",
              }}
            >
              <td style={{ padding: "14px 12px" }}>
                <span
                  style={{
                    fontSize: 11,
                    fontFamily: "monospace",
                    background: "#fef3c7",
                    padding: "2px 6px",
                    borderRadius: 4,
                  }}
                >
                  {bs.name}
                </span>
              </td>
              <td style={{ padding: "14px 12px", fontSize: 11, color: "#666" }}>
                Button
              </td>
              <td
                style={{
                  padding: "14px 12px",
                  fontSize: 11,
                  fontFamily: "monospace",
                  color: "#555",
                }}
              >
                {bs.sizePx}
              </td>
              <td style={{ padding: "14px 12px", fontSize: 11, color: "#555" }}>
                {bs.weight}
              </td>
              <td
                style={{
                  padding: "14px 12px",
                  fontSize: 11,
                  fontFamily: "monospace",
                  color: "#555",
                }}
              >
                {bs.lineHeightPx}
                {bs.letterSpacing !== "normal" && (
                  <span style={{ display: "block", color: "#aaa" }}>
                    ls: {bs.letterSpacing}
                  </span>
                )}
              </td>
              <td style={{ padding: "14px 12px" }}>
                <button
                  style={{
                    fontFamily: "var(--font-family, Pretendard)",
                    fontSize: `var(${bs.sizeVar})`,
                    fontWeight:
                      `var(${bs.weightVar})` as React.CSSProperties["fontWeight"],
                    letterSpacing: bs.letterSpacing,
                    padding: "6px 14px",
                    background: "var(--color-primary-500, #00cd3c)",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    cursor: "pointer",
                  }}
                >
                  {bs.sample}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── Visual Preview Story ────────────────────────── */
const FONT_SIZES: FontScaleRowProps[] = [
  { variable: "--font-size-10", px: 10 },
  { variable: "--font-size-12", px: 12 },
  { variable: "--font-size-13", px: 13 },
  { variable: "--font-size-15", px: 15 },
  { variable: "--font-size-17", px: 17 },
];

function TypePreviewStory() {
  const sampleText = "가나다라마바사 ABCDEFG 0123456789 !@#";

  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        padding: 32,
        maxWidth: 900,
        background: "#fff",
      }}
    >
      <h2
        style={{
          fontSize: 20,
          fontWeight: 700,
          marginBottom: 32,
          color: "#111",
        }}
      >
        Typography Preview
      </h2>

      {/* 폰트 크기 스케일 */}
      <section style={{ marginBottom: 48 }}>
        <h3
          style={{
            fontSize: 13,
            fontWeight: 600,
            marginBottom: 20,
            color: "#444",
            borderBottom: "1px solid #eee",
            paddingBottom: 8,
          }}
        >
          Font Size Primitive Scale
        </h3>
        {FONT_SIZES.map((f) => (
          <div
            key={f.variable}
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 24,
              marginBottom: 12,
              borderBottom: "1px solid #f5f5f5",
              paddingBottom: 12,
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontFamily: "monospace",
                color: "#888",
                width: 130,
                flexShrink: 0,
              }}
            >
              {f.variable}
            </span>
            <span
              style={{ fontSize: 11, color: "#aaa", width: 40, flexShrink: 0 }}
            >
              {f.px}px
            </span>
            <span
              style={{
                fontFamily: "var(--font-family, Pretendard)",
                fontSize: `var(${f.variable})`,
                color: "#111",
              }}
            >
              {sampleText}
            </span>
          </div>
        ))}
      </section>

      {/* 헤딩 계층 */}
      <section style={{ marginBottom: 48 }}>
        <h3
          style={{
            fontSize: 13,
            fontWeight: 600,
            marginBottom: 20,
            color: "#444",
            borderBottom: "1px solid #eee",
            paddingBottom: 8,
          }}
        >
          Heading Hierarchy
        </h3>
        {(["h1", "h2"] as const).map((level) => {
          const isH1 = level === "h1";
          return (
            <div key={level} style={{ marginBottom: 20 }}>
              <span
                style={{
                  fontFamily: "var(--font-family, Pretendard)",
                  fontSize: `var(--text-${level}-size)`,
                  fontWeight:
                    `var(--text-${level}-weight)` as React.CSSProperties["fontWeight"],
                  lineHeight: `var(--text-${level}-line-height)`,
                  color: "#111",
                  display: "block",
                }}
              >
                {isH1
                  ? "H1 — 멜론 음악 스트리밍"
                  : "H2 — 오늘의 추천 플레이리스트"}
              </span>
              <span
                style={{ fontSize: 11, color: "#aaa", fontFamily: "monospace" }}
              >
                {isH1 ? "--text-h1-*" : "--text-h2-*"}
              </span>
            </div>
          );
        })}
      </section>

      {/* 본문 계층 */}
      <section style={{ marginBottom: 48 }}>
        <h3
          style={{
            fontSize: 13,
            fontWeight: 600,
            marginBottom: 20,
            color: "#444",
            borderBottom: "1px solid #eee",
            paddingBottom: 8,
          }}
        >
          Body &amp; Caption
        </h3>
        <div
          style={{
            padding: 20,
            background: "#f9f9f9",
            borderRadius: 8,
            maxWidth: 480,
          }}
        >
          {(["b1", "b2", "b3", "b4"] as const).map((level) => {
            const labels: Record<string, string> = {
              b1: "[B1 Bold] 오늘의 아티스트 스포트라이트",
              b2: "[B2] 매일 업데이트되는 맞춤 추천 음악을 들어보세요.",
              b3: "[B3 Bold] 장르 / 팝 · 인디",
              b4: "[B4] 앨범 발매 2024.01.15",
            };
            return (
              <p
                key={level}
                style={{
                  fontFamily: "var(--font-family, Pretendard)",
                  fontSize: `var(--text-${level}-size)`,
                  fontWeight:
                    `var(--text-${level}-weight)` as React.CSSProperties["fontWeight"],
                  lineHeight: `var(--text-${level}-line-height)`,
                  color: "#111",
                  margin: "0 0 8px",
                }}
              >
                {labels[level]}
              </p>
            );
          })}
          <div
            style={{
              borderTop: "1px solid #e5e5e5",
              paddingTop: 8,
              marginTop: 4,
            }}
          >
            {(["c1", "c2", "c3"] as const).map((level) => {
              const labels: Record<string, string> = {
                c1: "[C1] 스트리밍 2,341만회",
                c2: "[C2 SemiBold] 좋아요 12.4만",
                c3: "[C3] 마지막 업데이트 · 방금 전",
              };
              return (
                <p
                  key={level}
                  style={{
                    fontFamily: "var(--font-family, Pretendard)",
                    fontSize: `var(--text-${level}-size)`,
                    fontWeight:
                      `var(--text-${level}-weight)` as React.CSSProperties["fontWeight"],
                    lineHeight: `var(--text-${level}-line-height)`,
                    color: "var(--color-text-grey, #666666)",
                    margin: "0 0 4px",
                  }}
                >
                  {labels[level]}
                </p>
              );
            })}
          </div>
        </div>
      </section>

      {/* 다크 배경 */}
      <section>
        <h3
          style={{
            fontSize: 13,
            fontWeight: 600,
            marginBottom: 20,
            color: "#444",
            borderBottom: "1px solid #eee",
            paddingBottom: 8,
          }}
        >
          다크 배경에서의 텍스트
        </h3>
        <div
          style={{
            padding: 24,
            background: "var(--color-surface-black, #000000)",
            borderRadius: 8,
            maxWidth: 480,
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-family, Pretendard)",
              fontSize: "var(--text-h2-size)",
              fontWeight:
                "var(--text-h2-weight)" as React.CSSProperties["fontWeight"],
              color: "var(--color-text-primary-white, #ffffff)",
              margin: "0 0 8px",
            }}
          >
            H2 — 화이트 텍스트
          </p>
          <p
            style={{
              fontFamily: "var(--font-family, Pretendard)",
              fontSize: "var(--text-b2-size)",
              fontWeight:
                "var(--text-b2-weight)" as React.CSSProperties["fontWeight"],
              color: "var(--color-text-secondary-white, rgba(255,255,255,0.2))",
              margin: 0,
            }}
          >
            B2 — 보조 화이트 텍스트 (text-secondary-white)
          </p>
        </div>
      </section>
    </div>
  );
}

/* ── Meta ───────────────────────────────────────── */
const meta = {
  title: "Tokens/Typography",
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/5M1LvWsBc0k5w9PoV10zq0/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--draft-?node-id=7-19820",
    },
  },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const ScaleTable: Story = {
  name: "Scale Table — 타입 스케일 표",
  render: () => <TypeScaleTable />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("text-style-h1")).toBeInTheDocument();
    await expect(canvas.getByTestId("text-style-b2")).toBeInTheDocument();
    await expect(canvas.getByTestId("text-style-c3")).toBeInTheDocument();
  },
};

export const VisualPreview: Story = {
  name: "Visual Preview — 계층 미리보기",
  render: () => <TypePreviewStory />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByText("H1 — 멜론 음악 스트리밍"),
    ).toBeInTheDocument();
    await expect(canvas.getByText(/B2.*업데이트/)).toBeInTheDocument();
  },
};
