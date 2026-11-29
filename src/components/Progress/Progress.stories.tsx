import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Progress } from './Progress'

const meta = {
  title: 'Components/Progress',
  component: Progress,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-[min(20rem,calc(100vw-2rem))]">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    tone: { control: 'select', options: ['primary', 'secondary', 'success', 'warning', 'alert'] },
    variant: { control: 'select', options: ['bar', 'segmented'] },
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
  },
  args: {
    value: 55,
    label: 'hang tight',
    showValue: true,
    size: 'md',
    tone: 'primary',
    variant: 'bar',
    glitch: true,
    indeterminate: false,
  },
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

export const Standard: Story = {}

export const Segmented: Story = { args: { variant: 'segmented' } }

export const Indeterminate: Story = { args: { indeterminate: true, label: '// LOADING' } }

export const Complete: Story = { args: { value: 100, tone: 'success', label: 'upload complete' } }

export const WithoutGlitch: Story = { args: { glitch: false } }

export const Tones: Story = {
  render: (args) => (
    <div className="space-y-5">
      {(['primary', 'secondary', 'success', 'warning', 'alert'] as const).map((tone, i) => (
        <Progress key={tone} {...args} tone={tone} label={tone} value={30 + i * 15} />
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div className="space-y-5">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Progress key={size} {...args} size={size} label={size} />
      ))}
    </div>
  ),
}

export const Live: Story = {
  render: function LiveStory(args) {
    const [value, setValue] = useState(0)
    useEffect(() => {
      const t = setInterval(() => setValue((v) => (v >= 100 ? 0 : Math.min(100, v + 7))), 700)
      return () => clearInterval(t)
    }, [])
    return <Progress {...args} value={value} tone={value >= 100 ? 'success' : 'primary'} label={value >= 100 ? 'done' : 'hang tight'} />
  },
}
