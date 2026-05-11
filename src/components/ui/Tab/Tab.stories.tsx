import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Tab, TabList } from "./Tab";

const TicketIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M3.5 7.5A1 1 0 0 1 4.5 6.5h11A1 1 0 0 1 16.5 7.5v1a1.5 1.5 0 0 0 0 3v1A1 1 0 0 1 15.5 13.5h-11A1 1 0 0 1 3.5 12.5v-1a1.5 1.5 0 0 0 0-3v-1Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

const meta = {
  title: "UI/Tab",
  component: Tab,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/5M1LvWsBc0k5w9PoV10zq0/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--draft-?node-id=2-11161",
    },
  },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    selected: { control: "boolean" },
    disabled: { control: "boolean" },
    showIcon: { control: "boolean" },
  },
} satisfies Meta<typeof Tab>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── 개별 Tab ───────────────────────────────────────────────────────────────

export const LgDefault: Story = {
  name: "Lg / Default",
  args: {
    label: "Labled",
    size: "lg",
    selected: false,
    disabled: false,
    showIcon: true,
    icon: <TicketIcon />,
  },
};

export const LgSelected: Story = {
  name: "Lg / Selected",
  args: {
    label: "Labled",
    size: "lg",
    selected: true,
    disabled: false,
    showIcon: true,
    icon: <TicketIcon />,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tab = canvas.getByRole("tab");
    await expect(tab).toHaveAttribute("aria-selected", "true");
  },
};

export const LgDisabled: Story = {
  name: "Lg / Disabled",
  args: {
    label: "Labled",
    size: "lg",
    selected: false,
    disabled: true,
    showIcon: true,
    icon: <TicketIcon />,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tab = canvas.getByRole("tab");
    await expect(tab).toHaveAttribute("aria-disabled", "true");
  },
};

export const MdDefault: Story = {
  name: "Md / Default",
  args: {
    label: "Label",
    size: "md",
    selected: false,
    disabled: false,
    showIcon: true,
    icon: <TicketIcon />,
  },
};

export const MdSelected: Story = {
  name: "Md / Selected",
  args: {
    label: "Label",
    size: "md",
    selected: true,
    disabled: false,
    showIcon: true,
    icon: <TicketIcon />,
  },
};

export const MdDisabled: Story = {
  name: "Md / Disabled",
  args: {
    label: "Label",
    size: "md",
    selected: false,
    disabled: true,
    showIcon: true,
    icon: <TicketIcon />,
  },
};

export const SmDefault: Story = {
  name: "Sm / Default",
  args: { label: "menu", size: "sm", selected: false, disabled: false },
};

export const SmSelected: Story = {
  name: "Sm / Selected",
  args: { label: "menu", size: "sm", selected: true, disabled: false },
};

export const SmDisabled: Story = {
  name: "Sm / Disabled",
  args: { label: "menu", size: "sm", selected: false, disabled: true },
};

// ─── TabList ─────────────────────────────────────────────────────────────────

export const TabListSm: StoryObj<typeof TabList> = {
  name: "TabList / Sm",
  render: () => {
    const [active, setActive] = React.useState(0);
    return (
      <TabList
        size="sm"
        tabs={[{ label: "menu" }, { label: "menu" }, { label: "menu" }]}
        activeIndex={active}
        onTabChange={setActive}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole("tab");
    await expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    await userEvent.click(tabs[1]);
    await expect(tabs[1]).toHaveAttribute("aria-selected", "true");
  },
};

export const TabListMd: StoryObj<typeof TabList> = {
  name: "TabList / Md (Menu)",
  render: () => {
    const [active, setActive] = React.useState(0);
    return (
      <TabList
        size="md"
        tabs={[
          { label: "Label", icon: <TicketIcon /> },
          { label: "Label", icon: <TicketIcon /> },
          { label: "Label", icon: <TicketIcon /> },
          { label: "Label", icon: <TicketIcon /> },
        ]}
        activeIndex={active}
        onTabChange={setActive}
      />
    );
  },
};

export const TabListLg: StoryObj<typeof TabList> = {
  name: "TabList / Lg",
  render: () => {
    const [active, setActive] = React.useState(0);
    return (
      <TabList
        size="lg"
        tabs={[
          { label: "Labled", icon: <TicketIcon /> },
          { label: "Labled", icon: <TicketIcon /> },
          { label: "Labled", icon: <TicketIcon /> },
        ]}
        activeIndex={active}
        onTabChange={setActive}
      />
    );
  },
};
