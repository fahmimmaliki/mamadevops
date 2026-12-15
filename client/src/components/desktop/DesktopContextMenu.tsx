import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useColorModeValue } from "@chakra-ui/react";
import type { RootState } from "@/store";
import { setDesktopBackground, setTheme, type ThemeType } from "@/store/settings";

const backgroundOptions = [
  { name: "Mama DevOps", path: "/images/desktop-bg/mamadevops-bg.webp" },
  { name: "Mama Background", path: "/images/desktop-bg/mama-bg.webp" },
  { name: "Butterfly", path: "/images/desktop-bg/butterfly.webp" },
  { name: "Arch UWU", path: "/images/desktop-bg/arch-uwu.webp" },
  { name: "Debian UWU", path: "/images/desktop-bg/debian-uwu.webp" },
];

const themeOptions: { name: string; value: ThemeType }[] = [
  { name: "Light", value: "light" },
  { name: "Dark", value: "dark" },
  { name: "Debian", value: "debian" },
  { name: "Arch", value: "arch" },
  { name: "Mama", value: "mama" },
  { name: "Hyprland", value: "hyprland" },
];

interface DesktopContextMenuProps {
  isOpen: boolean;
  onClose: () => void;
  position: { x: number; y: number };
}

export function DesktopContextMenu({ isOpen, onClose, position }: DesktopContextMenuProps) {
  const dispatch = useDispatch();
  const menuRef = useRef<HTMLDivElement>(null);
  const currentBackground = useSelector<RootState, string>(
    (state) => state.settings.desktopBackground
  );
  const currentTheme = useSelector<RootState, ThemeType>(
    (state) => state.settings.theme
  );

  // High contrast context menu colors for guaranteed visibility
  // Always use light background with dark text for maximum readability
  const menuBg = "#ffffff"; // Always white background
  const menuBorder = "#cccccc"; // Medium gray border
  const headerBg = "#f8f8f8"; // Light gray header
  const headerBorder = "#e0e0e0"; // Light gray header border
  const headerText = "#333333"; // Dark gray header text
  const menuText = "#000000"; // Always black text for maximum contrast
  const itemHoverBg = "#e6f3ff"; // Light blue hover
  const checkmarkColor = "#0078d4"; // Blue checkmark

  const handleBackgroundChange = (backgroundPath: string) => {
    dispatch(setDesktopBackground(backgroundPath));
    onClose();
  };

  const handleThemeChange = (theme: ThemeType) => {
    dispatch(setTheme(theme));
    onClose();
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen, onClose]);

  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Adjust position to ensure menu stays within viewport
  const menuWidth = 200;
  const menuHeight = (backgroundOptions.length + themeOptions.length) * 32 + 100; // Approximate height for both sections
  const adjustedX = Math.min(position.x, window.innerWidth - menuWidth);
  const adjustedY = Math.min(position.y, window.innerHeight - menuHeight);

  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
          .context-menu, .context-menu * {
            color: #000000 !important;
            background-color: #ffffff !important;
          }
          .context-menu-item:hover {
            background-color: #e6f3ff !important;
          }
          .context-menu-header {
            color: #333333 !important;
            background-color: #f8f8f8 !important;
          }
        `
      }} />
      <div
        ref={menuRef}
        className="context-menu"
        style={{
          position: "fixed",
          top: adjustedY,
          left: adjustedX,
          zIndex: 9999,
          backgroundColor: menuBg,
          border: `1px solid ${menuBorder}`,
          borderRadius: "4px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
          minWidth: "200px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontSize: "14px",
          userSelect: "none",
          color: "#000000",
        }}
      >
      {/* Background Section */}
      <div
        style={{
          padding: "8px 12px",
          fontWeight: "bold",
          borderBottom: `1px solid ${headerBorder}`,
          backgroundColor: headerBg,
          color: headerText,
        }}
      >
        Change Desktop Background
      </div>
      {backgroundOptions.map((option, index) => (
        <div
          key={option.path}
          onClick={() => handleBackgroundChange(option.path)}
          style={{
            padding: "8px 12px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            backgroundColor: "transparent",
            transition: "background-color 0.1s ease",
            color: "#000000",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = itemHoverBg;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
          }}
        >
          {currentBackground === option.path && (
            <span style={{ marginRight: "8px", color: checkmarkColor }}>✓</span>
          )}
          <span style={{ marginLeft: currentBackground === option.path ? "0" : "24px" }}>
            {option.name}
          </span>
        </div>
      ))}

      {/* Theme Section */}
      <div
        style={{
          padding: "8px 12px",
          fontWeight: "bold",
          borderBottom: `1px solid ${headerBorder}`,
          borderTop: `1px solid ${headerBorder}`,
          backgroundColor: headerBg,
          color: headerText,
          marginTop: "4px",
        }}
      >
        Change Theme
      </div>
      {themeOptions.map((option, index) => (
        <div
          key={option.value}
          onClick={() => handleThemeChange(option.value)}
          style={{
            padding: "8px 12px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            backgroundColor: "transparent",
            transition: "background-color 0.1s ease",
            color: "#000000",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = itemHoverBg;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
          }}
        >
          {currentTheme === option.value && (
            <span style={{ marginRight: "8px", color: checkmarkColor }}>✓</span>
          )}
          <span style={{ marginLeft: currentTheme === option.value ? "0" : "24px" }}>
            {option.name}
          </span>
        </div>
      ))}
      </div>
    </>
  );
}