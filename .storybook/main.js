import { defineMain } from '@storybook/nextjs-vite/node';
import tailwindcss from '@tailwindcss/vite';

export default defineMain({
  "stories": [
    "../components/**/*.stories.@(js|jsx)"
  ],
  "addons": [
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  "framework": "@storybook/nextjs-vite",
  "staticDirs": [
    "../public"
  ],
  // Next 는 turbopack 으로 Tailwind 를 돌리고, Storybook(Vite)은 이 플러그인으로 돌린다
  viteFinal: (config) => {
    config.plugins.push(tailwindcss());
    return config;
  }
});
