import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Logo } from "./Logo";

const meta = {
  title: "UI/Logo",
  component: Logo,
  tags: ["autodocs"],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/5M1LvWsBc0k5w9PoV10zq0/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--draft-?node-id=2001-8153",
    },
  },
  argTypes: {
    alt: {
      control: "text",
      description: "이미지 대체 텍스트",
    },
    width: {
      control: "number",
      description: "너비 (px)",
    },
    height: {
      control: "number",
      description: "높이 (px)",
    },
  },
  args: {
    alt: "Melon",
    width: 130,
    height: 36,
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Small: Story = {
  name: "Size / Small",
  args: {
    width: 80,
    height: 22,
  },
};

export const Medium: Story = {
  name: "Size / Medium",
  args: {
    width: 130,
    height: 36,
  },
};

export const Large: Story = {
  name: "Size / Large",
  args: {
    width: 200,
    height: 55,
  },
};

export const OnDarkBackground: Story = {
  name: "Background / Dark",
  decorators: [
    (Story) => (
      <div
        style={{
          backgroundColor: "var(--color-text-primary)",
          padding: "var(--spacing-lg)",
          display: "inline-flex",
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export const Render: Story = {
  name: "Interaction / Render",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const logo = canvas.getByRole("img", { name: /melon/i });

    await expect(logo).toBeInTheDocument();
    await expect(logo).toHaveAttribute("alt", "Melon");
  },
};
