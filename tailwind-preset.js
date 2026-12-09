/**
 * Tailwind preset with the colour tokens and font sizes the components expect.
 * Usage (tailwind.config.js):  presets: [require('@edutek-io/ui/tailwind-preset')]
 * and add "./node_modules/@edutek-io/ui/src/**\/*.js" to `content`.
 */
module.exports = {
  theme: {
    extend: {
      colors: {
        white1: 'var(--color-white-1)',
        primary: 'var(--color-primary)',
        primary20: 'var(--color-primary-20)',
        secondary: 'var(--color-secondary)',
        blue1: 'var(--color-blue-1)',
        blue2: 'var(--color-blue-2)',
        gray1: 'var(--color-gray-1)',
        gray2: 'var(--color-gray-2)',
        gray3: 'var(--color-gray-3)',
        gray4: 'var(--color-gray-4)',
        red500: 'var(--color-red-500)',
        black50: 'var(--color-black50)',
        success: 'var(--color-success)',
        danger: 'var(--color-danger)',
        gold: 'var(--color-gold)',
        deactive: 'var(--color-deactive)',
      },
      fontSize: {
        'sm-md': '14px',
        md: '16px',
      },
      maxWidth: {
        'screen-3xl': '1400px',
      },
      screens: {
        '3xl': '1600px',
      },
    },
  },
}
