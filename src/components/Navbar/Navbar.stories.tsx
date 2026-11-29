import type { Meta, StoryObj } from '@storybook/react-vite'
import { Navbar, NavbarItem, NavbarMenu, NavbarMenuLink } from './Navbar'
import { Button } from '../Button'

const meta = {
  title: 'Components/Navbar',
  component: Navbar,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: { glitch: true, sticky: false, children: null },
} satisfies Meta<typeof Navbar>

export default meta
type Story = StoryObj<typeof meta>

const Thumb = ({ from, to }: { from: string; to: string }) => (
  <span className="block h-full w-full" style={{ background: `repeating-linear-gradient(45deg, ${from} 0 8px, ${to} 8px 16px)` }} />
)

const brand = <span className="font-mono text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">GLIXOR<span className="text-brand-primary">_</span></span>

export const Standard: Story = {
  render: (args) => (
    <div className="min-h-[480px] p-6">
      <Navbar
        {...args}
        brand={brand}
        actions={<Button size="xs" glitch={false}>Sign in</Button>}
      >
        <NavbarItem label="Services" menu={
          <NavbarMenu columns={1}>
            <NavbarMenuLink href="#" title="Consulting" description="Architecture reviews and audits." />
            <NavbarMenuLink href="#" title="Build" description="Ship production UI faster." />
          </NavbarMenu>
        } />
        <NavbarItem label="Products" menu={
          <NavbarMenu>
            <NavbarMenuLink href="#" title="Algochurn" description="Prepare for tech interviews like never before." media={<Thumb from="#12141e" to="#22273b" />} />
            <NavbarMenuLink href="#" title="Tailwind Master Kit" description="Production ready Tailwind css components for your next project." media={<Thumb from="#e9edf5" to="#ffffff" />} />
            <NavbarMenuLink href="#" title="Moonbeam" description="Never write from scratch again. Go from idea to blog in minutes." media={<Thumb from="#00f0ff" to="#12141e" />} />
            <NavbarMenuLink href="#" title="Rogue" description="Respond to government RFPs, RFIs and RFQs 10x faster using AI." media={<Thumb from="#ff007f" to="#12141e" />} />
          </NavbarMenu>
        } />
        <NavbarItem label="Pricing" href="#" active />
      </Navbar>
    </div>
  ),
}

export const WithoutGlitch: Story = { args: { glitch: false }, render: Standard.render }

export const LinksOnly: Story = {
  render: (args) => (
    <div className="p-6">
      <Navbar {...args} brand={brand}>
        <NavbarItem label="Docs" href="#" />
        <NavbarItem label="Blog" href="#" active />
        <NavbarItem label="About" href="#" />
      </Navbar>
    </div>
  ),
}

/** The same navbar below `md`: one menu button; links, the mega-menu (as an inline section) and the actions open as a stacked menu. */
export const Mobile: Story = {
  globals: { viewport: { value: 'mobile', isRotated: false } },
  render: Standard.render,
}
