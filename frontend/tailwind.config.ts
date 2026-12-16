import type { Config } from "tailwindcss";

const tinta = {
  50: "#f4f4f4",
  100: "#e6e6e6",
  200: "#cfcfcf",
  400: "#7a7a7a",
  500: "#0a0a0a",
  600: "#0a0a0a",
  700: "#333333",
};

const gris = {
  50: "#f4f4f4",
  100: "#ececec",
  200: "#dedede",
  300: "#8f8f8f",
  400: "#666666",
  500: "#5c5c5c",
  600: "#474747",
  700: "#333333",
  800: "#1f1f1f",
  900: "#0a0a0a",
};

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Paleta en blanco y negro; verde, ámbar y rojo quedan solo para estados
      colors: {
        blue: tinta,
        indigo: tinta,
        sky: tinta,
        slate: gris,
        gray: gris,
      },
      fontFamily: {
        head: ["var(--font-syne)", "sans-serif"],
        body: ["var(--font-dm)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
