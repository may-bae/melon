import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";

/* ── 타입 ───────────────────────────────────────── */
interface SwatchProps {
  variable: string;
  label: string;
  hex: string;
  textDark?: boolean;
}

interface GroupProps {
  title: string;
  swatches: SwatchProps[];
}

interface SemanticRowProps {
  variable: string;
  label: string;
  ref: string;
  hex: string;
}

/* ── 원시 컴포넌트 ──────────────────────────────── */
function Swatch({ variable, label, hex, textDark = false }: SwatchProps) {
  return (
    <div
      style={{ display: "flex", flexDirection: "column", gap: 6, width: 96 }}
    >
      <div
        title={variable}
        style={{
          width: 96,
          height: 64,
          borderRadius: 8,
          background: `var(${variable})`,
          border: "1px solid rgba(0,0,0,0.08)",
          display: "flex",
          alignItems: "flex-end",
          padding: "4px 6px",
        }}
      >
        <span
          style={{
            fontSize: 10,
            color: textDark ? "#000" : "#fff",
            opacity: 0.85,
            fontFamily: "monospace",
          }}
        >
          {hex}
        </span>
      </div>
      <span
        style={{
          fontSize: 11,
          color: "#333",
          fontFamily: "monospace",
          wordBreak: "break-all",
        }}
      >
        {variable}
      </span>
      <span style={{ fontSize: 10, color: "#888" }}>{label}</span>
    </div>
  );
}

function SwatchGroup({ title, swatches }: GroupProps) {
  return (
    <section style={{ marginBottom: 40 }}>
      <h3
        style={{
          fontSize: 13,
          fontWeight: 600,
          marginBottom: 16,
          color: "#111",
          borderBottom: "1px solid #eee",
          paddingBottom: 8,
        }}
      >
        {title}
      </h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {swatches.map((s) => (
          <Swatch key={s.variable} {...s} />
        ))}
      </div>
    </section>
  );
}

function SemanticRow({ variable, label, ref: refVar, hex }: SemanticRowProps) {
  return (
    <tr>
      <td style={{ padding: "6px 12px 6px 0", verticalAlign: "middle" }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 6,
            background: `var(${variable})`,
            border: "1px solid rgba(0,0,0,0.08)",
            flexShrink: 0,
          }}
        />
      </td>
      <td
        style={{
          padding: "6px 12px",
          fontSize: 12,
          fontFamily: "monospace",
          color: "#111",
        }}
      >
        {variable}
      </td>
      <td
        style={{
          padding: "6px 12px",
          fontSize: 11,
          fontFamily: "monospace",
          color: "#555",
        }}
      >
        {refVar}
      </td>
      <td style={{ padding: "6px 12px", fontSize: 11, color: "#888" }}>
        {label}
      </td>
      <td
        style={{
          padding: "6px 12px",
          fontSize: 11,
          fontFamily: "monospace",
          color: "#aaa",
        }}
      >
        {hex}
      </td>
    </tr>
  );
}

/* ── Stories ────────────────────────────────────── */
function PrimitivesStory() {
  const scale = [
    "900",
    "800",
    "700",
    "600",
    "500",
    "400",
    "300",
    "200",
    "100",
    "50",
  ];

  const groups: GroupProps[] = [
    {
      title: "Primary — Melon Green",
      swatches: scale.map((s) => ({
        variable: `--color-primary-${s}`,
        label: `Primary/${s}`,
        hex: (
          {
            "900": "#003d12",
            "800": "#005c1c",
            "700": "#007a26",
            "600": "#009930",
            "500": "#00cd3c",
            "400": "#33d966",
            "300": "#66e690",
            "200": "#99f2ba",
            "100": "#ccfae5",
            "50": "#e5fdf2",
          } as Record<string, string>
        )[s],
        textDark: ["300", "200", "100", "50"].includes(s),
      })),
    },
    {
      title: "Grey",
      swatches: scale.map((s) => ({
        variable: `--color-grey-${s}`,
        label: `Grey/${s}`,
        hex: (
          {
            "900": "#1a1a1a",
            "800": "#333333",
            "700": "#505050",
            "600": "#666666",
            "500": "#888888",
            "400": "#999999",
            "300": "#bbbbbb",
            "200": "#dddddd",
            "100": "#f2f2f2",
            "50": "#f9f9f9",
          } as Record<string, string>
        )[s],
        textDark: ["300", "200", "100", "50"].includes(s),
      })),
    },
    {
      title: "Red",
      swatches: scale.map((s) => ({
        variable: `--color-red-${s}`,
        label: `Red/${s}`,
        hex: (
          {
            "900": "#4d0008",
            "800": "#801020",
            "700": "#aa2535",
            "600": "#d94c5e",
            "500": "#ff9295",
            "400": "#ffa8ab",
            "300": "#ffbfc1",
            "200": "#ffd5d6",
            "100": "#ffeaeb",
            "50": "#fff5f5",
          } as Record<string, string>
        )[s],
        textDark: ["400", "300", "200", "100", "50"].includes(s),
      })),
    },
    {
      title: "Green",
      swatches: scale.map((s) => ({
        variable: `--color-green-${s}`,
        label: `Green/${s}`,
        hex: (
          {
            "900": "#1c2707",
            "800": "#374d0d",
            "700": "#537414",
            "600": "#6e9a1a",
            "500": "#8ac121",
            "400": "#9cca42",
            "300": "#add464",
            "200": "#c4e090",
            "100": "#e2efc7",
            "50": "#f3f9e9",
          } as Record<string, string>
        )[s],
        textDark: ["300", "200", "100", "50"].includes(s),
      })),
    },
    {
      title: "Blue",
      swatches: scale.map((s) => ({
        variable: `--color-blue-${s}`,
        label: `Blue/${s}`,
        hex: (
          {
            "900": "#001a33",
            "800": "#003a6b",
            "700": "#0058b3",
            "600": "#0078d7",
            "500": "#00a1f1",
            "400": "#33b5e5",
            "300": "#66c9e8",
            "200": "#99e6f2",
            "100": "#ccf0ff",
            "50": "#e6f7ff",
          } as Record<string, string>
        )[s],
        textDark: ["300", "200", "100", "50"].includes(s),
      })),
    },
    {
      title: "Yellow",
      swatches: scale.map((s) => ({
        variable: `--color-yellow-${s}`,
        label: `Yellow/${s}`,
        hex: (
          {
            "900": "#3a2a00",
            "800": "#6b4a00",
            "700": "#a65a00",
            "600": "#d97700",
            "500": "#f2c94c",
            "400": "#f7d96b",
            "300": "#fbe88b",
            "200": "#fde9a8",
            "100": "#ffe7b8",
            "50": "#fff7d6",
          } as Record<string, string>
        )[s],
        textDark: ["500", "400", "300", "200", "100", "50"].includes(s),
      })),
    },
  ];

  const opacityScale = [
    "100",
    "90",
    "80",
    "70",
    "60",
    "50",
    "40",
    "30",
    "20",
    "10",
  ];

  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        padding: 32,
        maxWidth: 1100,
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
        Primitive Colors
      </h2>
      {groups.map((g) => (
        <SwatchGroup key={g.title} {...g} />
      ))}

      <section style={{ marginBottom: 40 }}>
        <h3
          style={{
            fontSize: 13,
            fontWeight: 600,
            marginBottom: 16,
            color: "#111",
            borderBottom: "1px solid #eee",
            paddingBottom: 8,
          }}
        >
          White (Opacity Scale) — 체커보드 배경으로 확인
        </h3>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            padding: 16,
            borderRadius: 8,
            backgroundImage:
              "repeating-conic-gradient(#ccc 0% 25%, #fff 0% 50%)",
            backgroundSize: "16px 16px",
          }}
        >
          {opacityScale.map((s) => (
            <div
              key={s}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 6,
                width: 80,
              }}
            >
              <div
                style={{
                  width: 80,
                  height: 48,
                  borderRadius: 6,
                  background: `var(--color-white-${s})`,
                  border: "1px solid rgba(0,0,0,0.1)",
                }}
              />
              <span
                style={{ fontSize: 10, fontFamily: "monospace", color: "#333" }}
              >{`--color-white-${s}`}</span>
              <span style={{ fontSize: 10, color: "#888" }}>{s}%</span>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: 40 }}>
        <h3
          style={{
            fontSize: 13,
            fontWeight: 600,
            marginBottom: 16,
            color: "#111",
            borderBottom: "1px solid #eee",
            paddingBottom: 8,
          }}
        >
          Black (Opacity Scale)
        </h3>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            padding: 16,
            borderRadius: 8,
            backgroundImage:
              "repeating-conic-gradient(#ccc 0% 25%, #fff 0% 50%)",
            backgroundSize: "16px 16px",
          }}
        >
          {opacityScale.map((s) => (
            <div
              key={s}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 6,
                width: 80,
              }}
            >
              <div
                style={{
                  width: 80,
                  height: 48,
                  borderRadius: 6,
                  background: `var(--color-black-${s})`,
                  border: "1px solid rgba(0,0,0,0.1)",
                }}
              />
              <span
                style={{ fontSize: 10, fontFamily: "monospace", color: "#333" }}
              >{`--color-black-${s}`}</span>
              <span style={{ fontSize: 10, color: "#888" }}>{s}%</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

type SemanticSection = { heading: string; rows: SemanticRowProps[] };

function SemanticsStory() {
  const sections: SemanticSection[] = [
    {
      heading: "Surface",
      rows: [
        {
          variable: "--color-surface-white",
          label: "기본 배경",
          ref: "--color-white-100",
          hex: "#ffffff",
        },
        {
          variable: "--color-surface-grey",
          label: "보조 배경",
          ref: "--color-grey-100",
          hex: "#f2f2f2",
        },
        {
          variable: "--color-surface-light-grey",
          label: "라이트 배경",
          ref: "--color-grey-50",
          hex: "#f9f9f9",
        },
        {
          variable: "--color-surface-accent",
          label: "강조 배경",
          ref: "--color-primary-500",
          hex: "#00cd3c",
        },
        {
          variable: "--color-surface-black",
          label: "다크 배경",
          ref: "--color-black-100",
          hex: "#000000",
        },
        {
          variable: "--color-surface-active",
          label: "활성 상태",
          ref: "--color-primary-600",
          hex: "#009930",
        },
        {
          variable: "--color-surface-pressed",
          label: "눌린 상태",
          ref: "--color-primary-700",
          hex: "#007a26",
        },
        {
          variable: "--color-surface-secondary",
          label: "보조 강조 배경",
          ref: "--color-green-500",
          hex: "#8ac121",
        },
      ],
    },
    {
      heading: "Text",
      rows: [
        {
          variable: "--color-text-primary-black",
          label: "주요 텍스트",
          ref: "--color-black-100",
          hex: "#000000",
        },
        {
          variable: "--color-text-primary-white",
          label: "반전 텍스트",
          ref: "--color-white-100",
          hex: "#ffffff",
        },
        {
          variable: "--color-text-secondary-dark-grey",
          label: "보조 텍스트",
          ref: "--color-grey-700",
          hex: "#505050",
        },
        {
          variable: "--color-text-secondary-white",
          label: "반전 보조 텍스트",
          ref: "--color-white-20",
          hex: "#ffffff33",
        },
        {
          variable: "--color-text-secondary",
          label: "보조 강조 텍스트",
          ref: "--color-green-500",
          hex: "#8ac121",
        },
        {
          variable: "--color-text-disabled",
          label: "비활성 텍스트",
          ref: "--color-grey-400",
          hex: "#999999",
        },
        {
          variable: "--color-text-accent",
          label: "강조 텍스트",
          ref: "--color-primary-500",
          hex: "#00cd3c",
        },
        {
          variable: "--color-text-grey",
          label: "회색 텍스트",
          ref: "--color-grey-600",
          hex: "#666666",
        },
        {
          variable: "--color-text-light-grey",
          label: "밝은 회색 텍스트",
          ref: "--color-grey-300",
          hex: "#bbbbbb",
        },
        {
          variable: "--color-text-success",
          label: "성공",
          ref: "--color-primary-500",
          hex: "#00cd3c",
        },
        {
          variable: "--color-text-info",
          label: "정보",
          ref: "--color-blue-500",
          hex: "#00a1f1",
        },
        {
          variable: "--color-text-warning",
          label: "경고",
          ref: "--color-yellow-500",
          hex: "#f2c94c",
        },
        {
          variable: "--color-text-error",
          label: "오류",
          ref: "--color-red-500",
          hex: "#ff9295",
        },
      ],
    },
    {
      heading: "Icon",
      rows: [
        {
          variable: "--color-icon-white",
          label: "흰 아이콘",
          ref: "--color-white-100",
          hex: "#ffffff",
        },
        {
          variable: "--color-icon-black",
          label: "검정 아이콘",
          ref: "--color-black-100",
          hex: "#000000",
        },
        {
          variable: "--color-icon-accent",
          label: "강조 아이콘",
          ref: "--color-primary-500",
          hex: "#00cd3c",
        },
        {
          variable: "--color-icon-grey",
          label: "회색 아이콘",
          ref: "--color-grey-600",
          hex: "#666666",
        },
        {
          variable: "--color-icon-light-grey",
          label: "밝은 회색",
          ref: "--color-grey-300",
          hex: "#bbbbbb",
        },
        {
          variable: "--color-icon-success",
          label: "성공",
          ref: "--color-primary-500",
          hex: "#00cd3c",
        },
        {
          variable: "--color-icon-info",
          label: "정보",
          ref: "--color-blue-500",
          hex: "#00a1f1",
        },
        {
          variable: "--color-icon-warning",
          label: "경고",
          ref: "--color-yellow-500",
          hex: "#f2c94c",
        },
        {
          variable: "--color-icon-error",
          label: "오류",
          ref: "--color-red-500",
          hex: "#ff9295",
        },
        {
          variable: "--color-icon-secondary",
          label: "보조 강조",
          ref: "--color-green-500",
          hex: "#8ac121",
        },
        {
          variable: "--color-icon-disabled",
          label: "비활성",
          ref: "--color-grey-400",
          hex: "#999999",
        },
      ],
    },
    {
      heading: "Border / Stroke",
      rows: [
        {
          variable: "--color-border-default",
          label: "기본 테두리",
          ref: "--color-grey-200",
          hex: "#dddddd",
        },
        {
          variable: "--color-border-divider",
          label: "구분선",
          ref: "--color-grey-100",
          hex: "#f2f2f2",
        },
        {
          variable: "--color-border-accent",
          label: "강조 테두리",
          ref: "--color-primary-500",
          hex: "#00cd3c",
        },
        {
          variable: "--color-border-focused",
          label: "포커스",
          ref: "--color-primary-800",
          hex: "#005c1c",
        },
        {
          variable: "--color-border-secondary",
          label: "보조 강조",
          ref: "--color-green-500",
          hex: "#8ac121",
        },
        {
          variable: "--color-border-grey",
          label: "회색 테두리",
          ref: "--color-grey-600",
          hex: "#666666",
        },
        {
          variable: "--color-border-disabled",
          label: "비활성",
          ref: "--color-grey-400",
          hex: "#999999",
        },
      ],
    },
  ];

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
          marginBottom: 32,
          color: "#111",
        }}
      >
        Semantic Colors
      </h2>
      {sections.map((sec) => (
        <section key={sec.heading} style={{ marginBottom: 40 }}>
          <h3
            style={{
              fontSize: 13,
              fontWeight: 600,
              marginBottom: 12,
              color: "#111",
              borderBottom: "1px solid #eee",
              paddingBottom: 8,
            }}
          >
            {sec.heading}
          </h3>
          <table style={{ borderCollapse: "collapse", width: "100%" }}>
            <thead>
              <tr style={{ background: "#f9f9f9" }}>
                {["", "CSS Variable", "Primitive 참조", "용도", "Hex"].map(
                  (h) => (
                    <th
                      key={h}
                      style={{
                        padding: "6px 12px",
                        textAlign: "left",
                        fontSize: 11,
                        color: "#666",
                        fontWeight: 600,
                      }}
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {sec.rows.map((r) => (
                <SemanticRow key={r.variable} {...r} />
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  );
}

/* ── Meta ───────────────────────────────────────── */
const meta = {
  title: "Tokens/Colors",
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/5M1LvWsBc0k5w9PoV10zq0/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--draft-?node-id=7-21512",
    },
  },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primitives: Story = {
  name: "Primitives — 원시 색상",
  render: () => <PrimitivesStory />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Primary 500 스워치가 렌더링됐는지 확인
    const swatches = canvasElement.querySelectorAll(
      '[title="--color-primary-500"]',
    );
    await expect(swatches.length).toBeGreaterThan(0);
  },
};

export const Semantics: Story = {
  name: "Semantics — 의미적 색상",
  render: () => <SemanticsStory />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Surface")).toBeInTheDocument();
    await expect(canvas.getByText("Text")).toBeInTheDocument();
    await expect(canvas.getByText("Icon")).toBeInTheDocument();
    await expect(canvas.getByText("Border / Stroke")).toBeInTheDocument();
  },
};
