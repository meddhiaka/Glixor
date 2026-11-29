import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Slider } from './Slider'
import type { SliderSlide } from './Slider'

function placeholderSlide(index: number, label: string, bg: string, fg: string): SliderSlide {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><rect width="800" height="450" fill="${bg}"/><text x="50%" y="50%" font-family="ui-monospace,monospace" font-size="32" font-weight="bold" fill="${fg}" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`
  return { src: `data:image/svg+xml,${encodeURIComponent(svg)}`, alt: `Slide ${index + 1}: ${label}` }
}

const defaultSlides: SliderSlide[] = [
  placeholderSlide(0, 'NODE_01', '#0a3d4a', 'theme(colors.brand.primary)'),
  placeholderSlide(1, 'NODE_02', '#3d0a35', 'theme(colors.brand.secondary)'),
  placeholderSlide(2, 'NODE_03', '#0a2d4a', 'theme(colors.brand.primary)'),
  placeholderSlide(3, 'NODE_04', '#1a0a4a', 'theme(colors.brand.secondary)'),
]

const hazardSlides: SliderSlide[] = [
  placeholderSlide(0, 'FEED_01', '#1a0a0a', 'theme(colors.brand.warning)'),
  placeholderSlide(1, 'FEED_02', '#1a0a0a', 'theme(colors.brand.alert)'),
  placeholderSlide(2, 'FEED_03', '#1a0a0a', 'theme(colors.brand.warning)'),
]

const meta = {
  title: 'Components/Sliders',
  component: Slider,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    tone: {
      control: 'select',
      options: ['default', 'hazard'],
    },
  },
  args: {
    slides: defaultSlides,
    currentIndex: 0,
    onIndexChange: () => {},
    tone: 'default',
    glitch: true,
  },
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

function StandardDemo() {
  const [index, setIndex] = useState(0)
  return (
    <div className="mx-auto max-w-3xl">
      <Slider slides={defaultSlides} currentIndex={index} onIndexChange={setIndex} />
    </div>
  )
}

export const Standard: Story = {
  render: () => <StandardDemo />,
}

function HazardOverrideDemo() {
  const [index, setIndex] = useState(0)
  return (
    <div className="mx-auto max-w-3xl">
      <Slider slides={hazardSlides} tone="hazard" currentIndex={index} onIndexChange={setIndex} />
    </div>
  )
}

export const HazardOverride: Story = {
  render: () => <HazardOverrideDemo />,
}

function WithoutGlitchDemo() {
  const [index, setIndex] = useState(0)
  return (
    <div className="mx-auto max-w-3xl">
      <Slider slides={defaultSlides} currentIndex={index} onIndexChange={setIndex} glitch={false} />
    </div>
  )
}

export const WithoutGlitch: Story = {
  render: () => <WithoutGlitchDemo />,
}

function CustomLabelDemo() {
  const [index, setIndex] = useState(0)
  return (
    <div className="mx-auto max-w-3xl">
      <Slider slides={defaultSlides} currentIndex={index} onIndexChange={setIndex} label="GALLERY_FEED" />
    </div>
  )
}

export const CustomLabel: Story = {
  render: () => <CustomLabelDemo />,
}
