import type { Preview } from '@storybook/react-vite'
import '../src/tailwind.css'
import '../src/index.css'
import { glixorTheme } from './glixorTheme'

import { withThemeByClassName } from "@storybook/addon-themes";

const preview: Preview = {
  parameters: {
    // Toolbar presets for checking responsive behaviour. Desktop first, then tablet and phone.
    viewport: {
      options: {
        desktop: { name: 'Desktop', styles: { width: '1440px', height: '900px' }, type: 'desktop' },
        tablet: { name: 'Tablet', styles: { width: '768px', height: '1024px' }, type: 'tablet' },
        mobile: { name: 'Mobile', styles: { width: '390px', height: '844px' }, type: 'mobile' },
        smallMobile: { name: 'Small mobile', styles: { width: '320px', height: '568px' }, type: 'mobile' },
      },
    },
    docs: {
      // Same Glixor theme for the autodocs / MDX pages
      theme: glixorTheme,
    },
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    },

    backgrounds: {
      options: {
        light: { name: 'light', value: '#ffffff' },
        dark: { name: 'dark', value: '#0a0b10' },
      },
    },
  },

  decorators: [withThemeByClassName({
      themes: {
          light: 'light',
          dark: 'dark',
      },
      defaultTheme: 'light',
  })]
};

export default preview;