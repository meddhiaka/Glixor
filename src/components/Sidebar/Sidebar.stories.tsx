import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Sidebar, SidebarItem, SidebarSection, SidebarToggle } from './Sidebar'
import { Button } from '../Button'
import { Badge } from '../Badge'

const meta = {
  title: 'Components/Sidebar',
  component: Sidebar,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  argTypes: {
    side: { control: 'select', options: ['left', 'right'] },
  },
  args: {
    side: 'left',
    glitch: true,
    overlay: false,
    title: 'Canvases',
    children: null,
  },
} satisfies Meta<typeof Sidebar>

export default meta
type Story = StoryObj<typeof meta>

const Plus = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" aria-hidden="true">
    <path d="M12 4v16M4 12h16" />
  </svg>
)

function Demo(args: React.ComponentProps<typeof Sidebar>) {
  const [open, setOpen] = useState(true)
  const [active, setActive] = useState(0)
  return (
    <div className="flex h-[480px] gap-4 p-4">
      <Sidebar
        {...args}
        open={open}
        onOpenChange={setOpen}
        actions={
          <>
            <button type="button" aria-label="New canvas" className="flex h-8 w-8 items-center justify-center text-slate-900 hover:text-brand-primary dark:text-white">
              <Plus />
            </button>
            <SidebarToggle open={open} onClick={() => setOpen(false)} />
          </>
        }
      >
        <SidebarSection>
          {[1, 2, 3, 4, 5].map((n, i) => (
            <SidebarItem key={n} active={active === i} onClick={() => setActive(i)}>
              Canvas {n}
            </SidebarItem>
          ))}
        </SidebarSection>
      </Sidebar>
      <div className="flex-1 pt-1">
        {!open && <SidebarToggle open={false} onClick={() => setOpen(true)} />}
      </div>
    </div>
  )
}

export const Standard: Story = { render: (args) => <Demo {...args} /> }

export const Right: Story = { args: { side: 'right' }, render: (args) => <div className="flex justify-end"><Demo {...args} /></div> }

export const WithoutGlitch: Story = { args: { glitch: false }, render: (args) => <Demo {...args} /> }

export const Sections: Story = {
  render: (args) => (
    <div className="h-[520px] p-4">
      <Sidebar {...args} title="Glixor" footer={<Button size="sm" variant="outline" fullWidth glitch={false}>Sign out</Button>}>
        <SidebarSection label="Workspace">
          <SidebarItem active trailing={<Badge size="xs" variant="primary">12</Badge>}>Inbox</SidebarItem>
          <SidebarItem>Projects</SidebarItem>
          <SidebarItem trailing="⌘K">Search</SidebarItem>
        </SidebarSection>
        <SidebarSection label="System">
          <SidebarItem>Settings</SidebarItem>
          <SidebarItem disabled>Billing</SidebarItem>
        </SidebarSection>
      </Sidebar>
    </div>
  ),
}

export const Overlay: Story = {
  args: { overlay: true },
  render: function OverlayStory(args) {
    const [open, setOpen] = useState(false)
    return (
      <div className="p-8">
        <Button glitch={false} onClick={() => setOpen(true)}>Open sidebar</Button>
        <Sidebar {...args} open={open} onOpenChange={setOpen} actions={<SidebarToggle onClick={() => setOpen(false)} />}>
          <SidebarSection>
            <SidebarItem active>Canvas 1</SidebarItem>
            <SidebarItem>Canvas 2</SidebarItem>
            <SidebarItem>Canvas 3</SidebarItem>
          </SidebarSection>
        </Sidebar>
      </div>
    )
  },
}
