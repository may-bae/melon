import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { DetailedCard } from "./DetailedCard";

const SAMPLE_SRC =
  "https://www.figma.com/api/mcp/asset/855aab6f-69bb-4d62-8e6b-d334ebe53aea";

const meta = {
  title: "UI/DetailedCard",
  component: DetailedCard,
  tags: ["autodocs"],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/5M1LvWsBc0k5w9PoV10zq0/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--draft-?node-id=2116-3458",
    },
    backgrounds: {
      default: "dark",
      values: [{ name: "dark", value: "#1a1a1a" }],
    },
  },
  argTypes: {
    layout: {
      control: "radio",
      options: ["vertical", "horizontal"],
    },
    state: {
      control: "radio",
      options: ["default", "focus"],
    },
  },
  args: {
    imageSrc: SAMPLE_SRC,
    imageAlt: "카드 썸네일",
    title: "금 받는 요일",
    artist: "한로로",
    tag: "멜론TV",
  },
} satisfies Meta<typeof DetailedCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const VerticalDefault: Story = {
  args: { layout: "vertical", state: "default" },
};

export const VerticalFocus: Story = {
  args: { layout: "vertical", state: "focus" },
};

export const HorizontalDefault: Story = {
  args: { layout: "horizontal", state: "default" },
};

export const HorizontalFocus: Story = {
  args: { layout: "horizontal", state: "focus" },
};

export const AllVariants: Story = {
  render: (args) => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto auto",
        gap: "24px",
        alignItems: "start",
      }}
    >
      <DetailedCard {...args} layout="vertical" state="default" />
      <DetailedCard {...args} layout="horizontal" state="default" />
      <DetailedCard {...args} layout="vertical" state="focus" />
      <DetailedCard {...args} layout="horizontal" state="focus" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const images = canvas.getAllByRole("img");
    expect(images).toHaveLength(4);
  },
};

export const Interactive: Story = {
  args: { layout: "vertical", state: "default" },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByRole("img", { name: args.imageAlt });
    expect(card).toBeInTheDocument();
    await userEvent.click(canvasElement.firstElementChild as HTMLElement);
  },
};
