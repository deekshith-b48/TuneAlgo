/** @type {import('tailwindcss').Config} */

/* =========================================================
   TuneAlgo — Signal Clarity design system (2026)
   Direction: light editorial SaaS · cobalt + teal · high type contrast
   WCAG 2.1 AA: body ≥4.5:1 · large text ≥3:1 · UI chrome ≥3:1
   Fonts: Syne (display) · DM Sans (body) · IBM Plex Mono (labels)
   ========================================================= */

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "#F3F5F8",
          soft: "#EAEFF5",
          warm: "#F8F6F3",
        },
        ink: {
          950: "#070B14",
          900: "#0C1220",
          800: "#151C2E",
          700: "#1E273B",
          600: "#2A354D",
          500: "#3D4A66",
          400: "#5B6B88",
          300: "#8494B0",
          200: "#B8C2D6",
          100: "#DDE3EE",
          50: "#EEF2F8",
        },
        brand: {
          50: "#EEF3FF",
          100: "#D9E4FF",
          200: "#B3C9FF",
          300: "#7AA0FF",
          400: "#4B78FF",
          500: "#1B4DFF",
          600: "#143DCC",
          700: "#0F2F9E",
          800: "#0B2275",
        },
        teal: {
          50: "#ECFDF8",
          100: "#D0F7EC",
          200: "#A3EED9",
          300: "#5CD9BC",
          400: "#2BC4A4",
          500: "#0D9F8F",
          600: "#0A7F73",
          700: "#086159",
        },
        fg: {
          on: "#0C1220",
          sub: "#3D4A66",
          muted: "#5B6B88",
          faint: "#8494B0",
          inverse: "#F8FAFC",
        },
        line: {
          DEFAULT: "rgba(12, 18, 32, 0.08)",
          strong: "rgba(12, 18, 32, 0.14)",
          soft: "rgba(12, 18, 32, 0.05)",
        },
      },

      fontFamily: {
        display: [
          "Syne",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        sans: [
          '"DM Sans"',
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          '"IBM Plex Mono"',
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },

      letterSpacing: {
        tightest: "-0.045em",
        tighter: "-0.03em",
        tight: "-0.02em",
      },

      fontSize: {
        hero: [
          "clamp(2.75rem, 7vw + 0.25rem, 5.75rem)",
          { lineHeight: "0.95", letterSpacing: "-0.04em", fontWeight: "700" },
        ],
        h2: [
          "clamp(2rem, 3.2vw + 0.75rem, 3.5rem)",
          { lineHeight: "1.05", letterSpacing: "-0.03em", fontWeight: "700" },
        ],
        h3: [
          "clamp(1.25rem, 0.8vw + 1rem, 1.65rem)",
          { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "700" },
        ],
        lede: [
          "clamp(1.05rem, 0.35vw + 0.95rem, 1.25rem)",
          { lineHeight: "1.55" },
        ],
        body: ["1rem", { lineHeight: "1.65" }],
        micro: [
          "0.75rem",
          { lineHeight: "1.4", letterSpacing: "0.06em", fontWeight: "600" },
        ],
      },

      maxWidth: {
        canvas: "72rem",
        wide: "84rem",
      },

      borderRadius: {
        panel: "1.5rem",
        surface: "1.25rem",
      },

      boxShadow: {
        lift: "0 18px 40px -24px rgba(12, 18, 32, 0.28)",
        soft: "0 8px 24px -12px rgba(12, 18, 32, 0.18)",
        focus: "0 0 0 3px rgba(27, 77, 255, 0.35)",
      },

      backgroundImage: {
        "mesh-hero":
          "radial-gradient(900px 520px at 12% -8%, rgba(27,77,255,0.14), transparent 55%)," +
          "radial-gradient(780px 480px at 92% 8%, rgba(13,159,143,0.12), transparent 55%)," +
          "radial-gradient(640px 400px at 50% 110%, rgba(27,77,255,0.08), transparent 55%)",
        "mesh-section":
          "radial-gradient(700px 400px at 80% 0%, rgba(13,159,143,0.08), transparent 60%)," +
          "radial-gradient(600px 360px at 10% 100%, rgba(27,77,255,0.07), transparent 60%)",
        "signal-line":
          "linear-gradient(90deg, #1B4DFF 0%, #0D9F8F 100%)",
        "grid-fine":
          "linear-gradient(rgba(12,18,32,0.045) 1px, transparent 1px)," +
          "linear-gradient(90deg, rgba(12,18,32,0.045) 1px, transparent 1px)",
      },

      backgroundSize: {
        "grid-40": "40px 40px",
      },

      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "gradient-x": {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
      },

      animation: {
        float: "float 7s ease-in-out infinite",
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        shimmer: "shimmer 2.8s linear infinite",
        "gradient-x": "gradient-x 8s ease infinite",
        "caret-blink": "caret-blink 1.15s steps(2) infinite",
      },
    },
  },

  plugins: [
    function ({ addUtilities, addBase }) {
      addBase({
        "html, body": { scrollBehavior: "smooth" },
        "::selection": {
          background: "rgba(27, 77, 255, 0.18)",
          color: "#0C1220",
        },
      });

      addUtilities({
        ".container-page": {
          "@apply mx-auto w-full max-w-canvas px-5 sm:px-8": {},
        },
        ".container-wide": {
          "@apply mx-auto w-full max-w-wide px-5 sm:px-8": {},
        },
        ".text-signal": {
          "@apply bg-signal-line bg-clip-text text-transparent": {},
        },
        ".scrollbar-none": {
          "-ms-overflow-style": "none",
          "scrollbar-width": "none",
          "&::-webkit-scrollbar": { display: "none" },
        },
      });
    },
  ],
};
