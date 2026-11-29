import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tooltip } from './Tooltip'
import { Button } from '../Button'

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    side: { control: 'select', options: ['top', 'bottom', 'left', 'right'] },
    tone: { control: 'select', options: ['default', 'alert'] },
  },
  args: {
    content: 'Focus Mode',
    side: 'top',
    tone: 'default',
    delay: 150,
    glitch: true,
    children: null,
  },
  render: (args) => (
    <div className="p-16">
      <Tooltip {...args}>
        <Button variant="outline" glitch={false}>
          Hover me
        </Button>
      </Tooltip>
    </div>
  ),
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Standard: Story = {}

export const WithShortcut: Story = { args: { shortcut: 'F' } }

export const Alert: Story = { args: { content: 'Delete node', shortcut: '⌫', tone: 'alert' } }

export const WithoutGlitch: Story = { args: { glitch: false, shortcut: 'F' } }

export const Sides: Story = {
  render: (args) => (
    <div className="grid grid-cols-2 gap-x-10 gap-y-20 px-16 py-12 sm:gap-x-40 sm:gap-y-24 sm:p-24">
      {(['top', 'bottom', 'left', 'right'] as const).map((side) => (
        <Tooltip key={side} {...args} side={side} open content={side}>
          <Button variant="ghost" glitch={false} size="sm">
            {side}
          </Button>
        </Tooltip>
      ))}
    </div>
  ),
}

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
    <path d={d} />
  </svg>
)

export const Toolbar: Story = {
  render: (args) => {
    const items = [
      { label: 'Comments', shortcut: 'C', d: 'M4 4h16v12H9l-5 4z' },
      { label: 'Inbox', shortcut: 'I', d: 'M3 13l3-8h12l3 8v6H3zM3 13h6l1 2h4l1-2h6' },
      { label: 'Focus Mode', shortcut: 'F', d: 'M12 3v5M12 16v5M3 12h5M16 12h5M12 8a4 4 0 100 8 4 4 0 000-8z' },
      { label: 'Download', shortcut: 'D', d: 'M12 3v13M6 11l6 6 6-6M4 21h16' },
      { label: 'Menu', shortcut: 'M', d: 'M4 6h16M4 12h16M4 18h16' },
    ]
    return (
      <div className="flex gap-1 border-2 border-slate-900 bg-white p-1.5 pt-1.5 dark:border-white dark:bg-brand-darkSurface">
        {items.map((it) => (
          <Tooltip key={it.label} {...args} content={it.label} shortcut={it.shortcut}>
            <Button variant="ghost" size="sm" iconOnly glitch={false} aria-label={it.label} className="!border-transparent">
              <Icon d={it.d} />
            </Button>
          </Tooltip>
        ))}
      </div>
    )
  },
}
