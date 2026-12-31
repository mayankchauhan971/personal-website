/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'dark-bg': '#020617',
      },
      fontSize: {
        'page-title': ['32px', { lineHeight: '1.25' }],
        title: ['18px', { lineHeight: '1.35' }],
        subheading: ['15px', { lineHeight: '1.4' }],
        subtitle: ['15px', { lineHeight: '1.6' }],
        body: ['14px', { lineHeight: '1.6' }],
        nav: ['15px', { lineHeight: '1.5' }],
        meta: ['12px', { lineHeight: '1.4' }],
        link: ['13px', { lineHeight: '1.5' }],
        tab: ['14px', { lineHeight: '1.5' }],
      },
    },
  },
  plugins: [],
}
