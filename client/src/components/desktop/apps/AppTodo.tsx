import { AppMarkdownLayout } from "@/components/desktop/apps/layout/AppMarkdownLayout";

const md = `
List of things that I want to implement in the future: (no promises and in no particular order! edit: 2023 and still no promises)

<br />

- ✅ Theme switcher (right-click the desktop or open Settings)
- ✅ Blog reader from the desktop
- ✅ Accessibility support: keyboard navigation and screen reader labels for desktop icons and the taskbar
- ✅ Accessibility support: app windows are labelled, take focus when opened and close with Escape
`;

export function AppTodo() {
  return <AppMarkdownLayout markdown={md} title="Todo" />;
}
