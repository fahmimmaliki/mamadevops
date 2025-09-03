import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store";
import { setDesktopBackground } from "@/store/settings";

const backgroundOptions = [
  { name: "Mama DevOps", path: "/images/desktop-bg/mamadevops-bg.jpeg" },
  { name: "Mama Background", path: "/images/desktop-bg/mama-bg.jpeg" },
  { name: "Butterfly", path: "/images/desktop-bg/butterfly.jpg" },
  { name: "Arch UWU", path: "/images/desktop-bg/arch-uwu.png" },
  { name: "Debian UWU", path: "/images/desktop-bg/debian-uwu.png" },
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

  const handleBackgroundChange = (backgroundPath: string) => {
    dispatch(setDesktopBackground(backgroundPath));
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
  const menuHeight = backgroundOptions.length * 32 + 60; // Approximate height
  const adjustedX = Math.min(position.x, window.innerWidth - menuWidth);
  const adjustedY = Math.min(position.y, window.innerHeight - menuHeight);

  return (
    <div
      ref={menuRef}
      style={{
        position: "fixed",
        top: adjustedY,
        left: adjustedX,
        zIndex: 9999,
        backgroundColor: "#ffffff",
        border: "1px solid #cccccc",
        borderRadius: "4px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
        minWidth: "200px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        fontSize: "14px",
        userSelect: "none",
      }}
    >
      <div
        style={{
          padding: "8px 12px",
          fontWeight: "bold",
          borderBottom: "1px solid #e0e0e0",
          backgroundColor: "#f8f8f8",
          color: "#666666",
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
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#e6f3ff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
          }}
        >
          {currentBackground === option.path && (
            <span style={{ marginRight: "8px", color: "#0078d4" }}>✓</span>
          )}
          <span style={{ marginLeft: currentBackground === option.path ? "0" : "24px" }}>
            {option.name}
          </span>
        </div>
      ))}
    </div>
  );
}