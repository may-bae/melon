import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";

/* ── 타입 ───────────────────────────────────────── */
interface SpacingRowProps {
  variable: string;
  label: string;
  px: number;
}

interface RadiusRowProps {
  variable: string;
  label: string;
  px: number;
}

interface ShadowRowProps {
  variable: string;
  label: string;
  value: string;
}

/* ── Spacing ────────────────────────────────────── */
const SPACING_TOKENS: SpacingRowProps[] = [
  { variable: "--spacing-xxs", label: "spacing-xxs", px: 4 },
  { variable: "--spacing-xs", label: "spacing-xs", px: 8 },
  { variable: "--spacing-sm", label: "spacing-sm", px: 12 },
  { variable: "--spacing-md", label: "spacing-md", px: 16 },
  { variable: "--spacing-lg", label: "spacing-lg", px: 20 },
  { variable: "--spacing-xl", label: "spacing-xl", px: 24 },
  { variable: "--spacing-2xl", label: "spacing-2xl", px: 32 },
  { variable: "--spacing-3xl", label: "spacing-3xl", px: 40 },
];

const MAX_SPACING_PX = 40;

function SpacingRow({ variable, label, px }: SpacingRowProps) {
  const barMaxWidth = 320;

  return (
    <tr data-testid={`spacing-row-${label}`}>
      <td
        style={{
          padding: "10px 16px 10px 0",
          width: 160,
          verticalAlign: "middle",
        }}
      >
        <span style={{ fontFamily: "monospace", fontSize: 12, color: "#111" }}>
          {variable}
        </span>
      </td>
      <td style={{ padding: "10px 12px", width: 60, verticalAlign: "middle" }}>
        <span style={{ fontSize: 12, color: "#555" }}>{px}px</span>
      </td>
      <td style={{ padding: "10px 0", verticalAlign: "middle" }}>
        <div
          style={{
            height: 20,
            width: `${(px / MAX_SPACING_PX) * barMaxWidth}px`,
            background: "var(--color-primary-500, #00cd3c)",
            borderRadius: 4,
            minWidth: 4,
          }}
        />
      </td>
      <td style={{ padding: "10px 0 10px 16px", verticalAlign: "middle" }}>
        <div style={{ display: "flex", gap: 2 }}>
          <div
            style={{
              width: `var(${variable})`,
              height: 20,
              background: "var(--color-primary-200, #99f2ba)",
              border: "1px dashed var(--color-primary-400, #33d966)",
              borderRadius: 2,
              flexShrink: 0,
            }}
          />
        </div>
      </td>
    </tr>
  );
}

function SpacingStory() {
  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        padding: 32,
        maxWidth: 800,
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
        Spacing
      </h2>
      <p style={{ fontSize: 13, color: "#666", marginBottom: 32 }}>
        Figma: <code>Spacing/*</code> · CSS: <code>--spacing-*</code>
      </p>

      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr style={{ background: "#f9f9f9" }}>
            {["CSS Variable", "Value", "상대 비율 바", "var() 실제 크기"].map(
              (h) => (
                <th
                  key={h}
                  style={{
                    padding: "8px 0",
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
          {SPACING_TOKENS.map((t) => (
            <SpacingRow key={t.variable} {...t} />
          ))}
        </tbody>
      </table>

      <section style={{ marginTop: 48 }}>
        <h3
          style={{
            fontSize: 14,
            fontWeight: 600,
            marginBottom: 16,
            color: "#111",
          }}
        >
          실제 간격 비교 — 박스 패딩
        </h3>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          {SPACING_TOKENS.map((t) => (
            <div
              key={t.variable}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div
                style={{
                  padding: `var(${t.variable})`,
                  background: "var(--color-primary-50, #e5fdf2)",
                  border: "1px solid var(--color-primary-200, #99f2ba)",
                  borderRadius: 6,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: 24,
                    height: 24,
                    background: "var(--color-primary-500, #00cd3c)",
                    borderRadius: 4,
                  }}
                />
              </div>
              <span
                style={{
                  fontSize: 10,
                  fontFamily: "monospace",
                  color: "#555",
                  textAlign: "center",
                }}
              >
                {t.px}px
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ── Radius ─────────────────────────────────────── */
const RADIUS_TOKENS: RadiusRowProps[] = [
  { variable: "--radius-none", label: "radius-none", px: 0 },
  { variable: "--radius-xxs", label: "radius-xxs", px: 2 },
  { variable: "--radius-xs", label: "radius-xs", px: 4 },
  { variable: "--radius-sm", label: "radius-sm", px: 8 },
  { variable: "--radius-lg", label: "radius-lg", px: 16 },
];

function RadiusStory() {
  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        padding: 32,
        maxWidth: 700,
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
        Border Radius
      </h2>
      <p style={{ fontSize: 13, color: "#666", marginBottom: 32 }}>
        Figma: <code>Radius/*</code> · CSS: <code>--radius-*</code>
      </p>

      <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        {RADIUS_TOKENS.map((t) => (
          <div
            key={t.variable}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              data-testid={`radius-${t.label}`}
              style={{
                width: 80,
                height: 80,
                background: "var(--color-primary-100, #ccfae5)",
                border: "2px solid var(--color-primary-400, #33d966)",
                borderRadius: `var(${t.variable})`,
              }}
            />
            <div style={{ textAlign: "center" }}>
              <div
                style={{ fontSize: 11, fontFamily: "monospace", color: "#111" }}
              >
                {t.variable}
              </div>
              <div style={{ fontSize: 10, color: "#888", marginTop: 2 }}>
                {t.px}px
              </div>
            </div>
          </div>
        ))}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 80,
              height: 80,
              background: "var(--color-primary-100, #ccfae5)",
              border: "2px solid var(--color-primary-400, #33d966)",
              borderRadius: "50%",
            }}
          />
          <div style={{ textAlign: "center" }}>
            <div
              style={{ fontSize: 11, fontFamily: "monospace", color: "#111" }}
            >
              50%
            </div>
            <div style={{ fontSize: 10, color: "#888", marginTop: 2 }}>
              Circle
            </div>
          </div>
        </div>
      </div>

      <section style={{ marginTop: 48 }}>
        <h3
          style={{
            fontSize: 14,
            fontWeight: 600,
            marginBottom: 16,
            color: "#111",
          }}
        >
          버튼/카드 예시
        </h3>
        <div
          style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            alignItems: "flex-start",
          }}
        >
          {RADIUS_TOKENS.map((t) => (
            <button
              key={t.variable}
              style={{
                padding: "8px 16px",
                background: "var(--color-primary-500, #00cd3c)",
                color: "#fff",
                border: "none",
                cursor: "pointer",
                fontSize: 12,
                borderRadius: `var(${t.variable})`,
              }}
            >
              {t.px}px
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ── Shadow ─────────────────────────────────────── */
const SHADOW_TOKENS: ShadowRowProps[] = [
  {
    variable: "--shadow-small",
    label: "shadow-small",
    value: "0 2px 4px rgba(0,0,0,0.05)",
  },
  {
    variable: "--shadow-medium",
    label: "shadow-medium",
    value: "0 4px 12px rgba(0,0,0,0.08)",
  },
  {
    variable: "--shadow-large",
    label: "shadow-large",
    value: "0 8px 24px rgba(0,0,0,0.12)",
  },
];

function ShadowStory() {
  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        padding: 32,
        maxWidth: 700,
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
        Shadow
      </h2>
      <p style={{ fontSize: 13, color: "#666", marginBottom: 40 }}>
        Figma: <code>Shadow/*</code> · CSS: <code>--shadow-*</code>
      </p>

      <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
        {SHADOW_TOKENS.map((t) => (
          <div
            key={t.variable}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              alignItems: "center",
            }}
          >
            <div
              data-testid={`shadow-${t.label}`}
              style={{
                width: 120,
                height: 80,
                background: "#fff",
                borderRadius: 8,
                boxShadow: `var(${t.variable})`,
              }}
            />
            <div style={{ textAlign: "center" }}>
              <div
                style={{ fontSize: 12, fontFamily: "monospace", color: "#111" }}
              >
                {t.variable}
              </div>
              <div style={{ fontSize: 10, color: "#888", marginTop: 4 }}>
                {t.value}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Meta ───────────────────────────────────────── */
const meta = {
  title: "Tokens/Spacing",
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/5M1LvWsBc0k5w9PoV10zq0/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--draft-?node-id=8-21845",
    },
  },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const SpacingTokens: Story = {
  name: "Spacing — 간격 토큰",
  render: () => <SpacingStory />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByTestId("spacing-row-spacing-xxs"),
    ).toBeInTheDocument();
    await expect(
      canvas.getByTestId("spacing-row-spacing-3xl"),
    ).toBeInTheDocument();
  },
};

export const RadiusTokens: Story = {
  name: "Radius — 모서리 반경",
  render: () => <RadiusStory />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("radius-radius-none")).toBeInTheDocument();
    await expect(canvas.getByTestId("radius-radius-lg")).toBeInTheDocument();
  },
};

export const ShadowTokens: Story = {
  name: "Shadow — 그림자",
  render: () => <ShadowStory />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("shadow-shadow-small")).toBeInTheDocument();
    await expect(canvas.getByTestId("shadow-shadow-large")).toBeInTheDocument();
  },
};
