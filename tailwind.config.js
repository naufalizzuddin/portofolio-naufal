// Colors are CSS variables (see src/style.css) so the light theme only
// redefines the variables; no per-class overrides are needed.
const token = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './en/**/*.html', './proyek/**/*.html', './src/**/*.js'],
  theme: {
    extend: {
      colors: {
        bg: token('bg'),
        deep: token('deep'),
        card: token('card'),
        card2: token('card2'),
        card3: token('card3'),
        line: token('line'),
        ink: token('ink'),
        muted: token('muted'),
        subtle: token('subtle'),
        accent: token('accent'),
        'accent-fill': token('accent-fill'),
        'on-accent': token('on-accent'),
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', 'system-ui', 'sans-serif'],
        body: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
