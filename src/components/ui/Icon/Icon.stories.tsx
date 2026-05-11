import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Icon } from "./Icon";
import type { IconName } from "./Icon";

const meta = {
  title: "UI/Icon",
  component: Icon,
  tags: ["autodocs"],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/5M1LvWsBc0k5w9PoV10zq0/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--draft-?node-id=2111-5743",
    },
  },
  argTypes: {
    name: {
      control: "select",
      options: [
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
      ] satisfies IconName[],
      description: "아이콘 이름",
    },
    size: {
      control: "radio",
      options: ["sm", "lg"],
      description: "아이콘 크기: sm=16px, lg=24px",
    },
    label: {
      control: "text",
      description: "접근성 레이블 (없으면 aria-hidden)",
    },
  },
  args: {
    name: "search",
    size: "lg",
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SizeSmall: Story = {
  name: "Size / Small (16px)",
  args: {
    name: "search",
    size: "sm",
    label: "검색",
  },
};

export const SizeLarge: Story = {
  name: "Size / Large (24px)",
  args: {
    name: "search",
    size: "lg",
    label: "검색",
  },
};

export const ColorInheritance: Story = {
  name: "Color / Inheritance",
  decorators: [
    (Story) => (
      <div
        style={{
          display: "flex",
          gap: "var(--spacing-lg)",
          alignItems: "center",
        }}
      >
        <span style={{ color: "var(--color-text-primary)" }}>
          <Story />
        </span>
        <span style={{ color: "var(--color-text-secondary)" }}>
          <Story />
        </span>
        <span style={{ color: "var(--color-brand-primary)" }}>
          <Story />
        </span>
        <span style={{ color: "var(--color-status-error)" }}>
          <Story />
        </span>
      </div>
    ),
  ],
  args: {
    name: "heart",
    size: "lg",
  },
};

export const AllIcons: Story = {
  name: "Gallery / All Icons",
  render: () => {
    const iconNames: IconName[] = [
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

    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fill, minmax(calc(var(--spacing-2xl) * 2.5), 1fr))",
          gap: "var(--spacing-lg)",
          padding: "var(--spacing-lg)",
          color: "var(--color-text-primary)",
        }}
      >
        {iconNames.map((name) => (
          <div
            key={name}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "var(--spacing-xs)",
            }}
          >
            <Icon name={name} size="lg" label={name} />
            <span
              style={{
                fontSize: "var(--font-size-sm)",
                color: "var(--color-text-secondary)",
                textAlign: "center",
                wordBreak: "break-all",
              }}
            >
              {name}
            </span>
          </div>
        ))}
      </div>
    );
  },
};

export const Interaction: Story = {
  name: "Interaction / Render",
  args: {
    name: "search",
    size: "lg",
    label: "검색",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const icon = canvas.getByRole("img", { name: "검색" });

    await expect(icon).toBeInTheDocument();
    await expect(icon).toHaveAttribute("aria-label", "검색");
  },
};

export const InteractionAriaHidden: Story = {
  name: "Interaction / Aria Hidden",
  args: {
    name: "close",
    size: "sm",
  },
  play: async ({ canvasElement }) => {
    const wrapper = canvasElement.querySelector("span[aria-hidden]");

    await expect(wrapper).not.toBeNull();
    await expect(wrapper).toHaveAttribute("aria-hidden", "true");
  },
};
