/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--colors-neutral-900)",
        foreground: "var(--colors-neutral-50)",
        border:     "var(--colors-neutral-500)",
        input:      "var(--colors-neutral-500)",
        ring:       "var(--colors-lime-500)",
        neutral: {
          50:  "var(--colors-neutral-50)",
          100: "var(--colors-neutral-100)",
          200: "var(--colors-neutral-200)",
          400: "var(--colors-neutral-400)",
          500: "var(--colors-neutral-500)",
          600: "var(--colors-neutral-600)",
          700: "var(--colors-neutral-700)",
          900: "var(--colors-neutral-900)",
        },
        lime: {
          500: "var(--colors-lime-500)",
          800: "var(--colors-lime-800)",
        },
        "fx-green": "var(--colors-green-500)",
        "fx-red":   "var(--colors-red-500)",
        /* shadcn semantic tokens (mapped to FX dark theme) */
        card: {
          DEFAULT:    "var(--colors-neutral-700)",
          foreground: "var(--colors-neutral-50)",
        },
        popover: {
          DEFAULT:    "var(--colors-neutral-700)",
          foreground: "var(--colors-neutral-50)",
        },
        primary: {
          DEFAULT:    "var(--colors-lime-500)",
          foreground: "var(--colors-neutral-900)",
        },
        secondary: {
          DEFAULT:    "var(--colors-neutral-600)",
          foreground: "var(--colors-neutral-50)",
        },
        muted: {
          DEFAULT:    "var(--colors-neutral-600)",
          foreground: "var(--colors-neutral-200)",
        },
        accent: {
          DEFAULT:    "var(--colors-neutral-600)",
          foreground: "var(--colors-neutral-50)",
        },
        destructive: {
          DEFAULT:    "var(--colors-red-500)",
          foreground: "var(--colors-neutral-50)",
        },
      },
      borderRadius: {
        lg:   "var(--corner-radius-16)",
        md:   "var(--corner-radius-8)",
        sm:   "4px",
        full: "var(--corner-radius-full)",
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', "monospace"],
      },
      spacing: {
        "025": "2px",
        "075": "6px",
        "100": "8px",
        "125": "10px",
        "150": "12px",
        "200": "16px",
        "250": "20px",
        "300": "24px",
        "400": "32px",
        "600": "48px",
      },
    },
  },
  plugins: [],
}
