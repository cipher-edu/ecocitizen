module.exports = {
  content: ["./index.html", "./src/**/*.{vue,ts}"],
  theme: {
    extend: {
      colors: {
        ecoGreen: "#48BB78",
        ecoDark: "#2D3748",
        ecoGrayLight: "#F7FAFC",
        ecoGray: "#EDF2F7"
      },
      borderRadius: {
        xl: "1rem"
      }
    }
  },
  plugins: []
};
