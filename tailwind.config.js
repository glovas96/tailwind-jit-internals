module.exports = {
  mode: 'jit',
  purge: ['./lab/**/*.html'],
  theme: {
    extend: {
      spacing: {
        18: '4.5rem',
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.text-balance': {
          'text-wrap': 'balance',
        },
      });
    },
  ],
};