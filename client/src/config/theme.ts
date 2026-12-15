// 1. Import `extendTheme`
import { extendTheme, ThemeConfig } from "@chakra-ui/react";

// Accessible and unique theme configurations with high contrast
export const themeConfigs = {
  light: {
    colors: {
      primary: "#2563eb", // Bright blue
      onPrimary: "#ffffff",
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
      primary: "#2563eb",
      onPrimary: "#ffffff",
      secondary: "#1d4ed8",
      background: "#000000", // Pure black background
      surface: "#1a202c", // Dark surface so white text stays readable in app windows
      text: "#ffffff",
      textSecondary: "#a0aec0",
      border: "#4a5568",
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
      onPrimary: "#3d3934",
      secondary: "#c4bfb7",
      background: "#f8f6f0", // Warm cream background
      surface: "#f0ede6",
      text: "#5c5650", // Warm dark grey, 6.7:1 on background
      textSecondary: "#6b6b6b", // Medium gray for secondary text
      border: "#d4d0c8", // Light beige border
      accent: "#a89f8d", // Muted brown accent
      success: "#6b8f47",
      warning: "#d4a017",
      error: "#c1666b",
      info: "#5a7d9a",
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
      onPrimary: "#1e40af",
      secondary: "#a8d5f9",
      background: "#ffffff", // Pure white
      surface: "#f8fafc",
      text: "#1e40af", // Dark blue for good contrast on light background
      textSecondary: "#1d4ed8", // Darker blue, 3.7:1 failed AA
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
      onPrimary: "#3b1f6e",
      secondary: "#b794c4",
      background: "#ffffff", // Pure white
      surface: "#f8f5fa",
      text: "#6b46c1", // Deep purple for good contrast on light background
      textSecondary: "#7c3aed", // Darker purple, 4.2:1 failed AA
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
  // Hyprland "unixporn" rice: Catppuccin Mocha palette (MIT), floating bar, blur, glowing borders
  hyprland: {
    colors: {
      primary: "#313244", // bars and window headers
      onPrimary: "#cdd6f4",
      secondary: "#45475a", // hover
      background: "#11111b",
      surface: "#1e1e2e", // window content
      text: "#cdd6f4",
      textSecondary: "#a6adc8",
      border: "#cba6f7", // mauve "active border"
      accent: "#89b4fa",
      success: "#a6e3a1",
      warning: "#f9e2af",
      error: "#f38ba8",
      info: "#89b4fa",
    },
    fonts: {
      // no webfont download: uses a dev font if installed, else the OS monospace
      body: '"JetBrains Mono", "Fira Code", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
      heading: '"JetBrains Mono", "Fira Code", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    },
    // !important: these override per-component Chakra styles, only while this theme is active
    globalStyles: {
      ".taskbar": {
        margin: "8px 8px 0",
        width: "calc(100% - 16px) !important",
        borderRadius: "12px",
        border: "2px solid #cba6f7 !important",
        backgroundColor: "rgba(30, 30, 46, 0.75) !important",
        backdropFilter: "blur(12px)",
        boxShadow: "0 0 12px rgba(203, 166, 247, 0.35)",
      },
      ".start-menu": {
        backgroundColor: "rgba(30, 30, 46, 0.85) !important",
        backdropFilter: "blur(12px)",
        border: "2px solid #cba6f7",
        borderRadius: "12px",
      },
      ".app-window": {
        filter: "drop-shadow(0 0 10px rgba(203, 166, 247, 0.35))",
      },
      ".app-window-header": {
        backgroundColor: "rgba(49, 50, 68, 0.85) !important",
        backdropFilter: "blur(12px)",
        borderWidth: "2px",
      },
      ".app-window-content": {
        backgroundColor: "rgba(30, 30, 46, 0.92) !important",
        backdropFilter: "blur(12px)",
        borderWidth: "2px",
      },
    },
    terminal: {
      background: "#1e1e2e",
      foreground: "#cdd6f4",
      ansi: [
        "#45475a", "#f38ba8", "#a6e3a1", "#f9e2af", "#89b4fa", "#f5c2e7", "#94e2d5", "#bac2de",
        "#585b70", "#f38ba8", "#a6e3a1", "#f9e2af", "#89b4fa", "#f5c2e7", "#94e2d5", "#a6adc8",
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
