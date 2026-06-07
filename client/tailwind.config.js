export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],

  theme: {
    extend: {
      fontFamily: {
        mono: ["JetBrains Mono", "monospace"],
      },

      colors: {
        bg: "#0b1120",
        card: "#111827",
        border: "#1f2937",
        accent: "#22f0c8",
      },

      maxWidth: {
        main: "1100px",
      },
    },
  },

  plugins: [],
};