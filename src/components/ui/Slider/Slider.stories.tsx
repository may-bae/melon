import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { useState } from "react";
import { Slider } from "./Slider";

const meta = {
  title: "UI/Slider",
  component: Slider,
  tags: ["autodocs"],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/5M1LvWsBc0k5w9PoV10zq0/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--draft-?node-id=2083-5752",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ padding: "var(--spacing-xl)", maxWidth: "360px" }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    value: {
      control: { type: "range", min: 0, max: 100, step: 1 },
      description: "현재 값 (controlled)",
    },
    defaultValue: {
      control: { type: "range", min: 0, max: 100, step: 1 },
      description: "초기값 (uncontrolled)",
    },
    min: {
      control: "number",
      description: "최솟값",
    },
    max: {
      control: "number",
      description: "최댓값",
    },
    step: {
      control: "number",
      description: "스텝 단위",
    },
    disabled: {
      control: "boolean",
      description: "비활성화 상태",
    },
    showValue: {
      control: "boolean",
      description: "값 레이블 표시 여부",
    },
    label: {
      control: "text",
      description: "슬라이더 레이블",
    },
  },
  args: {
    min: 0,
    max: 100,
    step: 1,
    defaultValue: 40,
    disabled: false,
    showValue: false,
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Default",
};

export const WithValueLabel: Story = {
  name: "State / Show Value",
  args: {
    showValue: true,
    defaultValue: 60,
  },
};

export const WithLabel: Story = {
  name: "State / With Label",
  args: {
    label: "볼륨",
    showValue: true,
    defaultValue: 50,
  },
};

export const Disabled: Story = {
  name: "State / Disabled",
  args: {
    disabled: true,
    defaultValue: 30,
  },
};

export const DisabledWithLabel: Story = {
  name: "State / Disabled With Label",
  args: {
    label: "볼륨",
    showValue: true,
    disabled: true,
    defaultValue: 30,
  },
};

export const CustomRange: Story = {
  name: "Variant / Custom Range",
  args: {
    min: 0,
    max: 200,
    step: 10,
    defaultValue: 100,
    showValue: true,
    label: "가격",
  },
};

export const StepFive: Story = {
  name: "Variant / Step 5",
  args: {
    step: 5,
    defaultValue: 25,
    showValue: true,
    label: "단계",
  },
};

export const Controlled: Story = {
  name: "Pattern / Controlled",
  render: () => {
    const ControlledSlider = () => {
      const [val, setVal] = useState(50);
      return (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--spacing-sm)",
          }}
        >
          <Slider value={val} onChange={setVal} showValue label="음량" />
          <div
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--text-c1-size)",
              color: "var(--color-text-grey)",
            }}
          >
            외부 상태: {val}
          </div>
        </div>
      );
    };
    return <ControlledSlider />;
  },
};

export const Interaction: Story = {
  name: "Interaction / Keyboard Navigation",
  args: {
    defaultValue: 50,
    showValue: true,
    label: "볼륨",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const slider = canvas.getByRole("slider");
    await expect(slider).toBeInTheDocument();
    await expect(slider).not.toBeDisabled();

    // 슬라이더에 포커스
    await userEvent.click(slider);

    // ArrowRight 키로 값 증가 확인
    const initialValue = Number(slider.getAttribute("aria-valuenow"));
    await userEvent.keyboard("{ArrowRight}");
    const newValue = Number(slider.getAttribute("aria-valuenow"));
    await expect(newValue).toBe(initialValue + 1);

    // ArrowLeft 키로 값 감소 확인
    await userEvent.keyboard("{ArrowLeft}");
    const backValue = Number(slider.getAttribute("aria-valuenow"));
    await expect(backValue).toBe(initialValue);
  },
};
