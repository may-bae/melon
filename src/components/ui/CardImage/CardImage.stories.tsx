import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { CardImage } from "./CardImage";

const SAMPLE_SRC =
  "https://www.figma.com/api/mcp/asset/7f6fcbc4-b73c-4cba-981f-9bb59ee900d5";

const meta = {
  title: "UI/CardImage",
  component: CardImage,
  tags: ["autodocs"],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/5M1LvWsBc0k5w9PoV10zq0/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--draft-?node-id=2135-1228",
    },
  },
  argTypes: {
    size: {
      control: "radio",
      options: ["sm", "md"],
    },
  },
  args: {
    src: SAMPLE_SRC,
    alt: "카드 썸네일",
  },
} satisfies Meta<typeof CardImage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Small: Story = {
  args: { size: "sm" },
};

export const Medium: Story = {
  args: { size: "md" },
};

export const BothSizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
      <CardImage {...args} size="sm" />
      <CardImage {...args} size="md" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const images = canvas.getAllByRole("img");
    expect(images).toHaveLength(2);
    expect(images[0]).toBeInTheDocument();
  },
};
