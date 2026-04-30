import type { Config } from "tailwindcss"

const config: Config = {
	darkMode: ["class"],
	content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
	theme: {
		container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },
		extend: {
			colors: {
				border: "hsl(var(--border))",
				input: "hsl(var(--input))",
				ring: "hsl(var(--ring))",
				background: "hsl(var(--background))",
				foreground: "hsl(var(--foreground))",
				primary: {
					DEFAULT: "hsl(var(--primary))",
					foreground: "hsl(var(--primary-foreground))",
				},
				secondary: {
					DEFAULT: "hsl(var(--secondary))",
					foreground: "hsl(var(--secondary-foreground))",
				},
				muted: {
					DEFAULT: "hsl(var(--muted))",
					foreground: "hsl(var(--muted-foreground))",
				},
				accent: {
					DEFAULT: "hsl(var(--accent))",
					foreground: "hsl(var(--accent-foreground))",
				},
				destructive: {
					DEFAULT: "hsl(var(--destructive))",
					foreground: "hsl(var(--destructive-foreground))",
				},
				card: {
					DEFAULT: "hsl(var(--card))",
					foreground: "hsl(var(--card-foreground))",
				},
				// FinSight palette
				navy: {
					50: "#eef2f9",
					100: "#d6def0",
					200: "#a9b9da",
					300: "#7c93c4",
					400: "#536ea9",
					500: "#324d88",
					600: "#1f3a72",
					700: "#152a55",
					800: "#0f1f3f",
					900: "#0a162e",
					950: "#06101f",
				},
				brand: {
					orange: "#F26B1A",
					"orange-light": "#FF8A3D",
					"orange-soft": "#FDE7D7",
					navy: "#142A55",
					"navy-deep": "#0E1F40",
				},
				success: {
					DEFAULT: "#16A34A",
					soft: "#DCFCE7",
				},
			},
			fontFamily: {
				sans: ["var(--font-inter)", "system-ui", "sans-serif"],
				display: ["var(--font-inter)", "system-ui", "sans-serif"],
				script: ["var(--font-script)", "cursive"],
			},
			borderRadius: {
				lg: "var(--radius)",
				md: "calc(var(--radius) - 2px)",
				sm: "calc(var(--radius) - 4px)",
			},
			boxShadow: {
				soft: "0 1px 2px 0 rgba(20, 42, 85, 0.04), 0 1px 3px 0 rgba(20, 42, 85, 0.06)",
				card: "0 4px 24px -8px rgba(20, 42, 85, 0.08), 0 2px 6px -2px rgba(20, 42, 85, 0.05)",
				"card-lg":
					"0 10px 40px -12px rgba(20, 42, 85, 0.12), 0 4px 12px -4px rgba(20, 42, 85, 0.06)",
				"ring-orange": "0 0 0 4px rgba(242, 107, 26, 0.12)",
			},
			keyframes: {
				"accordion-down": {
					from: { height: "0" },
					to: { height: "var(--radix-accordion-content-height)" },
				},
				"accordion-up": {
					from: { height: "var(--radix-accordion-content-height)" },
					to: { height: "0" },
				},
				spin: { to: { transform: "rotate(360deg)" } },
			},
			animation: {
				"accordion-down": "accordion-down 0.2s ease-out",
				"accordion-up": "accordion-up 0.2s ease-out",
			},
		},
	},
	plugins: [require("tailwindcss-animate")],
}
export default config
