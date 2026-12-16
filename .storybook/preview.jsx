import { definePreview } from '@storybook/nextjs-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { jua, notoSansKr } from '../app/fonts';
import '../app/globals.css';

// layout.jsx 처럼 <html> 에 글꼴 변수를 붙여 준다
document.documentElement.classList.add(jua.variable, notoSansKr.variable);

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});
