// 1. Import `extendTheme`
import { extendTheme, ThemeConfig } from "@chakra-ui/react";

// Accessible and unique theme configurations with high contrast
export const themeConfigs = {
  light: {
    colors: {
      primary: "#2563eb", // Bright blue
      secondary: "#1d4ed8",
      background: "#fafafa", // Soft white background
      surface: "#ffffff",
      text: "#1a202c", // Dark gray for good contrast on soft white
      textSecondary: "#4a5568", // Medium gray for secondary text
      border: "#e2e8f0", // Light gray for borders
      accent: "#f59e0b", // Warm amber
      success: "#10b981",
      warning: "#f59e0b",
      error: "#ef4444",
      info: "#3b82f6",
    },
    fonts: {
      body: "system-ui, -apple-system, sans-serif",
      heading: "system-ui, -apple-system, sans-serif",
    },
    terminal: {
      background: "#000000",
      foreground: "#ffffff",
      ansi: [
        "#000000", // 0: black
        "#ff0000", // 1: red
        "#00ff00", // 2: green
        "#ffff00", // 3: yellow
        "#0000ff", // 4: blue
        "#ff00ff", // 5: magenta
        "#00ffff", // 6: cyan
        "#ffffff", // 7: white
        "#808080", // 8: bright black
        "#ff4444", // 9: bright red
        "#44ff44", // 10: bright green
        "#ffff44", // 11: bright yellow
        "#4444ff", // 12: bright blue
        "#ff44ff", // 13: bright magenta
        "#44ffff", // 14: bright cyan
        "#ffffff", // 15: bright white
      ],
    },
  },
  dark: {
    colors: {
      primary: "#2563eb", // Dark blue for better visibility on light surfaces
      secondary: "#1d4ed8",
      background: "#000000", // Pure black background
      surface: "#ffffff", // Light surface for app window content
      text: "#ffffff", // White text for optimal readability on dark backgrounds
      textSecondary: "#4a5568", // Medium gray for secondary text on light surfaces
      border: "#e2e8f0", // Light gray border for visibility on light surfaces
      accent: "#f59e0b", // Warm amber accent
      success: "#10b981",
      warning: "#f59e0b",
      error: "#ef4444",
      info: "#3b82f6",
    },
    fonts: {
      body: "system-ui, -apple-system, sans-serif",
      heading: "system-ui, -apple-system, sans-serif",
    },
    terminal: {
      background: "#000000",
      foreground: "#ffffff",
      ansi: [
        "#000000", // 0: black
        "#ff0000", // 1: red
        "#00ff00", // 2: green
        "#ffff00", // 3: yellow
        "#0000ff", // 4: blue
        "#ff00ff", // 5: magenta
        "#00ffff", // 6: cyan
        "#ffffff", // 7: white
        "#808080", // 8: bright black
        "#ff4444", // 9: bright red
        "#44ff44", // 10: bright green
        "#ffff44", // 11: bright yellow
        "#4444ff", // 12: bright blue
        "#ff44ff", // 13: bright magenta
        "#44ffff", // 14: bright cyan
        "#ffffff", // 15: bright white
      ],
    },
  },
  debian: {
    colors: {
      primary: "#dad7cd", // Soft beige
      secondary: "#c4bfb7",
      background: "#f8f6f0", // Warm cream background
      surface: "#f0ede6",
      text: "#8b8680", // Warm grey text for appropriate contrast on light background
      textSecondary: "#6b6b6b", // Medium gray for secondary text
      border: "#d4d0c8", // Light beige border
      accent: "#a89f8d", // Muted brown accent
      success: "#6b8f47",
      warning: "#d4a017",
      error: "#c1666b",
      info: "#5a7d9a",
      debian: {
        500: "#dad7cd", // Soft beige
        600: "#c4bfb7",
      },
    },
    fonts: {
      body: "system-ui, -apple-system, sans-serif",
      heading: "system-ui, -apple-system, sans-serif",
    },
    terminal: {
      background: "#000000",
      foreground: "#ffffff",
      ansi: [
        "#000000", // 0: black
        "#cd0000", // 1: red (debian red)
        "#00ff00", // 2: green
        "#ffff00", // 3: yellow
        "#0000ff", // 4: blue
        "#ff00ff", // 5: magenta
        "#00ffff", // 6: cyan
        "#ffffff", // 7: white
        "#808080", // 8: bright black
        "#ff0000", // 9: bright red (debian bright red)
        "#44ff44", // 10: bright green
        "#ffff44", // 11: bright yellow
        "#4444ff", // 12: bright blue
        "#ff44ff", // 13: bright magenta
        "#44ffff", // 14: bright cyan
        "#ffffff", // 15: bright white
      ],
    },
  },
  arch: {
    colors: {
      primary: "#bde0fe", // Light blue
      secondary: "#a8d5f9",
      background: "#ffffff", // Pure white
      surface: "#f8fafc",
      text: "#1e40af", // Dark blue for good contrast on light background
      textSecondary: "#3b82f6", // Medium blue for secondary text
      border: "#dbeafe", // Very light blue border
      accent: "#60a5fa", // Medium blue accent
      success: "#10b981",
      warning: "#f59e0b",
      error: "#ef4444",
      info: "#3b82f6",
    },
    fonts: {
      body: "system-ui, -apple-system, sans-serif",
      heading: "system-ui, -apple-system, sans-serif",
    },
    terminal: {
      background: "#000000",
      foreground: "#ffffff",
      ansi: [
        "#000000", // 0: black
        "#ff0000", // 1: red
        "#00ff00", // 2: green
        "#ffff00", // 3: yellow
        "#1793d1", // 4: blue (arch blue)
        "#ff00ff", // 5: magenta
        "#00ffff", // 6: cyan
        "#ffffff", // 7: white
        "#808080", // 8: bright black
        "#ff4444", // 9: bright red
        "#44ff44", // 10: bright green
        "#ffff44", // 11: bright yellow
        "#5fd7ff", // 12: bright blue (arch bright blue)
        "#ff44ff", // 13: bright magenta
        "#44ffff", // 14: bright cyan
        "#ffffff", // 15: bright white
      ],
    },
  },
  mama: {
    colors: {
      primary: "#cdb4db", // Soft lavender
      secondary: "#b794c4",
      background: "#ffffff", // Pure white
      surface: "#f8f5fa",
      text: "#6b46c1", // Deep purple for good contrast on light background
      textSecondary: "#8b5cf6", // Medium purple for secondary text
      border: "#e9d5ff", // Very light purple border
      accent: "#a855f7", // Bright purple accent
      success: "#10b981",
      warning: "#f59e0b",
      error: "#ef4444",
      info: "#3b82f6",
    },
    fonts: {
      body: "system-ui, -apple-system, sans-serif",
      heading: "system-ui, -apple-system, sans-serif",
    },
    terminal: {
      background: "#000000",
      foreground: "#ffffff",
      ansi: [
        "#000000", // 0: black
        "#ff0000", // 1: red
        "#00ff00", // 2: green
        "#ffff00", // 3: yellow
        "#bd93f9", // 4: blue (purple-tinted)
        "#c026d3", // 5: magenta (purple)
        "#00ffff", // 6: cyan
        "#ffffff", // 7: white
        "#808080", // 8: bright black
        "#ff4444", // 9: bright red
        "#44ff44", // 10: bright green
        "#ffff44", // 11: bright yellow
        "#d6acff", // 12: bright blue (purple)
        "#ff44ff", // 13: bright magenta
        "#44ffff", // 14: bright cyan
        "#ffffff", // 15: bright white
      ],
    },
  },
};

// 2. Call `extendTheme` and pass your custom values
const theme = extendTheme({
  colors: {
    debian: {
      500: "#8e738d",
      600: "#7f677f",
    },
  },
});

export default theme;
