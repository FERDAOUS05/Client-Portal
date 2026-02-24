/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('daisyui'),
  ],
  daisyui: {
    themes: [
      {
        energycheck: {
          "primary": "#0BB5D9",
          "secondary": "#00B26B",
          "accent": "#FFC03D",
          "neutral": "#243444",
          "base-100": "#F4F6FA",
          "info": "#0BB5D9",
          "success": "#00B26B",
          "warning": "#FFC03D",
          "error": "#E65252",
        }
      },
      "light",
      "dark"
    ],
  },
}
