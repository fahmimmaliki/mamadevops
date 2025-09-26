import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import { useSelector } from "react-redux";
import { PropsWithChildren } from "react";
import type { RootState } from "@/store";
import { themeConfigs } from "@/config/theme";

export function ThemeProvider({
  children,
}: PropsWithChildren<Record<string, unknown>>) {
  const currentTheme = useSelector<RootState, string>(
    (state) => state.settings.theme
  );

  const themeConfig = themeConfigs[currentTheme as keyof typeof themeConfigs] || themeConfigs.debian;

  const dynamicTheme = extendTheme({
    colors: themeConfig.colors,
    fonts: themeConfig.fonts,
    styles: {
      global: {
        body: {
          bg: themeConfig.colors.background,
          color: themeConfig.colors.text,
        },
        // Ensure all text has proper contrast
        "*": {
          color: themeConfig.colors.text,
        },
        // Specific component overrides for better visibility
        ".chakra-text, .chakra-heading, p, span, div, label": {
          color: themeConfig.colors.text,
        },
        ".chakra-button": {
          color: themeConfig.colors.text,
          bg: themeConfig.colors.surface,
          borderColor: themeConfig.colors.border,
          _hover: {
            bg: themeConfig.colors.primary,
            color: themeConfig.colors.background,
          },
          _focus: {
            boxShadow: `0 0 0 3px ${themeConfig.colors.primary}33`,
          },
        },
        ".chakra-input, .chakra-select, .chakra-textarea": {
          color: themeConfig.colors.text,
          bg: themeConfig.colors.surface,
          borderColor: themeConfig.colors.border,
          _focus: {
            borderColor: themeConfig.colors.primary,
            boxShadow: `0 0 0 1px ${themeConfig.colors.primary}`,
          },
          _hover: {
            borderColor: themeConfig.colors.textSecondary,
          },
        },
        ".chakra-menu__menu-list": {
          bg: themeConfig.colors.surface,
          borderColor: themeConfig.colors.border,
          color: themeConfig.colors.text,
        },
        ".chakra-menu__menuitem": {
          color: themeConfig.colors.text,
          _hover: {
            bg: themeConfig.colors.primary,
            color: themeConfig.colors.background,
          },
          _focus: {
            bg: themeConfig.colors.primary,
            color: themeConfig.colors.background,
          },
        },
        // Desktop specific styling with high contrast
        ".desktop-icon": {
          color: themeConfig.colors.text,
          _hover: {
            color: themeConfig.colors.primary,
          },
        },
        ".taskbar": {
          bg: themeConfig.colors.surface,
          borderColor: themeConfig.colors.border,
          color: themeConfig.colors.text,
        },
        ".taskbar button": {
          color: themeConfig.colors.text,
          _hover: {
            bg: themeConfig.colors.primary,
            color: themeConfig.colors.background,
          },
        },
        // Context menu specific styling - FORCE black text for visibility
        ".context-menu, .context-menu *": {
          color: "#000000 !important",
          backgroundColor: "#ffffff !important",
        },
        ".context-menu-item": {
          color: "#000000 !important",
          _hover: {
            backgroundColor: "#e6f3ff !important",
            color: "#000000 !important",
          },
        },
        ".context-menu-header": {
          color: "#333333 !important",
          backgroundColor: "#f8f8f8 !important",
          borderColor: "#e0e0e0 !important",
        },
        // Override any global styles for the context menu
        "div[style*='position: fixed'][style*='z-index: 9999']": {
          color: "#000000 !important",
          backgroundColor: "#ffffff !important",
        },
        "div[style*='position: fixed'][style*='z-index: 9999'] *": {
          color: "#000000 !important",
        },
        // App window borders - ensure they follow theme colors
        ".app-window": {
          borderColor: themeConfig.colors.border,
        },
        ".app-window-header": {
          borderColor: themeConfig.colors.border,
        },
        ".app-window-content": {
          borderColor: themeConfig.colors.border,
        },
        // Ensure all app borders use theme colors
        "[class*='AppDesktopLayout']": {
          borderColor: themeConfig.colors.border,
        },
        "[class*='AppDesktopLayout'] *": {
          borderColor: themeConfig.colors.border,
        },
        // Start menu specific styling
        ".start-menu": {
          backgroundColor: themeConfig.colors.primary,
          borderColor: themeConfig.colors.border,
        },
        ".start-menu *": {
          borderColor: themeConfig.colors.border,
        },
        ".start-menu button:hover, .start-menu [role='button']:hover": {
          backgroundColor: themeConfig.colors.secondary,
        },
        // Time widget specific styling
        ".time-widget": {
          backgroundColor: themeConfig.colors.surface,
          color: themeConfig.colors.primary,
        },
        ".time-widget *": {
          color: themeConfig.colors.text,
        },
      },
    },
    components: {
      Button: {
        defaultProps: {
          colorScheme: "gray",
        },
        variants: {
          solid: {
            bg: themeConfig.colors.primary,
            color: themeConfig.colors.background,
            _hover: {
              bg: themeConfig.colors.secondary,
            },
          },
          outline: {
            borderColor: themeConfig.colors.border,
            color: themeConfig.colors.text,
            _hover: {
              bg: themeConfig.colors.surface,
            },
          },
        },
      },
      Input: {
        defaultProps: {
          focusBorderColor: themeConfig.colors.primary,
        },
        variants: {
          outline: {
            field: {
              bg: themeConfig.colors.surface,
              color: themeConfig.colors.text,
              borderColor: themeConfig.colors.border,
              _focus: {
                borderColor: themeConfig.colors.primary,
                boxShadow: `0 0 0 1px ${themeConfig.colors.primary}`,
              },
            },
          },
        },
      },
      Select: {
        defaultProps: {
          focusBorderColor: themeConfig.colors.primary,
        },
        variants: {
          outline: {
            field: {
              bg: themeConfig.colors.surface,
              color: themeConfig.colors.text,
              borderColor: themeConfig.colors.border,
              _focus: {
                borderColor: themeConfig.colors.primary,
                boxShadow: `0 0 0 1px ${themeConfig.colors.primary}`,
              },
            },
          },
        },
      },
    },
  });

  return <ChakraProvider theme={dynamicTheme}>{children}</ChakraProvider>;
}