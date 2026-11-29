import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Radio } from './Radio'
import { RadioGroup } from './RadioGroup'

const meta = {
  title: 'Components/Radio',
  component: RadioGroup,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    look: { control: 'select', options: ['dot', 'card'] },
    shape: { control: 'select', options: ['square', 'round'] },
    orientation: { control: 'select', options: ['vertical', 'horizontal'] },
  },
  args: {
    label: 'Email me',
    defaultValue: 'daily',
    size: 'md',
    look: 'dot',
    shape: 'square',
    glitch: true,
    disabled: false,
    required: false,
    orientation: 'vertical',
    children: null,
  },
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value="instantly" label="Instantly" />
      <Radio value="daily" label="Once a day" />
      <Radio value="weekly" label="Once a week" />
      <Radio value="never" label="Never" />
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Standard: Story = {}

export const Round: Story = { args: { shape: 'round' } }

export const Horizontal: Story = { args: { orientation: 'horizontal' } }

export const WithoutGlitch: Story = { args: { glitch: false } }

export const AllSizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-x-12 gap-y-6">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <RadioGroup key={size} {...args} label={`Size ${size}`} size={size}>
          <Radio value="daily" label="Once a day" />
          <Radio value="weekly" label="Once a week" />
        </RadioGroup>
      ))}
    </div>
  ),
}

export const WithDescriptions: Story = {
  render: (args) => (
    <RadioGroup {...args} label="Notification frequency" hint="You can change this at any time.">
      <Radio value="instantly" label="Instantly" description="Every event as it happens" />
      <Radio value="daily" label="Once a day" description="One digest at 09:00" />
      <Radio value="never" label="Never" description="Mute all email" />
    </RadioGroup>
  ),
}

export const Cards: Story = {
  args: { look: 'card', defaultValue: 'proxy' },
  render: (args) => (
    <div className="w-full max-w-sm">
      <RadioGroup {...args} label="Network mode">
        <Radio value="proxy" label="Proxy_Shield" description="Route traffic via external node" trailing="[ACTIVATE]" />
        <Radio value="direct" label="Direct_Link" description="Connect without relay" trailing="[ACTIVATE]" />
        <Radio value="ghost" label="Ghost_Mode" description="Unavailable on this plan" trailing="[LOCKED]" disabled />
      </RadioGroup>
    </div>
  ),
}

export const ErrorState: Story = {
  args: { defaultValue: undefined, required: true, error: 'Select a frequency to continue' },
}

export const Disabled: Story = {
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value="instantly" label="Instantly" />
      <Radio value="daily" label="Once a day" />
      <Radio value="never" label="Never" disabled />
    </RadioGroup>
  ),
}

export const Controlled: Story = {
  render: function ControlledStory(args) {
    const [value, setValue] = useState('weekly')
    return (
      <div className="space-y-4">
        <RadioGroup {...args} value={value} onValueChange={setValue}>
          <Radio value="daily" label="Once a day" />
          <Radio value="weekly" label="Once a week" />
        </RadioGroup>
        <p className="font-mono text-xs text-slate-500">// value: {value}</p>
      </div>
    )
  },
}
