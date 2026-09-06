module.exports = {
  content: [
    './public/index.html',
    './src/**/*.{html,js,jsx}',
    './components/**/*.{html,js,jsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'], // Add Poppins here
      },
    },
  },
  plugins: [],
};
