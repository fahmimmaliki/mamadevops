import { Box } from "@chakra-ui/react";
import styled from "@emotion/styled";
import { FitAddon } from "@xterm/addon-fit";
import { Terminal as Terminal_ } from "@xterm/xterm";
import { useRouter } from "next/router";
import { useEffect, useRef, useCallback } from "react";
import { isAndroid } from "react-device-detect";
import { useDispatch, useSelector } from "react-redux";
import { themeConfigs } from "@/config/theme";
import { type App } from "@/lib/apps/apps";
import { executeCommand } from "@/lib/terminal/terminal";
import type { RootState } from "@/store";
import {
  setActiveDesktopApp as setActiveDesktopAppAction,
  SetActiveDesktopAppAction,
} from "@/store/desktop";

const Container = styled(Box)`
  .xterm-viewport {
    overflow-y: auto;
  }
`;

const checkIfArrowKey = (str) => {
  const arrowKeys = ["\u001b[A", "\u001b[B", "\u001b[C", "\u001b[D"];

  return arrowKeys.includes(str);
};

type Props = {
  withHelp: boolean;
};

export default function XTerm(props: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<Terminal_ | null>(null);
  const router = useRouter();
  const dispatch = useDispatch();
  const currentTheme = useSelector<RootState, string>(
    (state) => state.settings.theme
  );
  const themeConfig = themeConfigs[currentTheme as keyof typeof themeConfigs] || themeConfigs.debian;
  const setActiveDesktopApp = useCallback<
    (args: App) => SetActiveDesktopAppAction
  >((payload) => dispatch(setActiveDesktopAppAction(payload)), [dispatch]);

  useEffect(() => {
    if (ref.current) {
      // Dispose existing terminal if it exists
      if (terminalRef.current) {
        terminalRef.current.dispose();
      }

      const ansiColors = themeConfig.terminal?.ansi || [];
      const terminalTheme = {
        background: themeConfig.terminal?.background || "#000000",
        foreground: themeConfig.terminal?.foreground || "#ffffff",
        black: ansiColors[0] || "#000000",
        red: ansiColors[1] || "#ff5555",
        green: ansiColors[2] || "#50fa7b",
        yellow: ansiColors[3] || "#f1fa8c",
        blue: ansiColors[4] || "#bd93f9",
        magenta: ansiColors[5] || "#ff79c6",
        cyan: ansiColors[6] || "#8be9fd",
        white: ansiColors[7] || "#bfbfbf",
        brightBlack: ansiColors[8] || "#4d4d4d",
        brightRed: ansiColors[9] || "#ff6e6e",
        brightGreen: ansiColors[10] || "#69ff94",
        brightYellow: ansiColors[11] || "#ffffa5",
        brightBlue: ansiColors[12] || "#d6acff",
        brightMagenta: ansiColors[13] || "#ff92df",
        brightCyan: ansiColors[14] || "#a4ffff",
        brightWhite: ansiColors[15] || "#ffffff",
      };

      const terminal = new Terminal_({
        cursorStyle: "bar",
        cursorBlink: true,
        lineHeight: isAndroid ? 1.4 : 1.2,
        fontFamily: "DOS VGA",
        theme: terminalTheme,
      });

      terminalRef.current = terminal;
      const fitAddon = new FitAddon();

      let command = "";
      terminal.loadAddon(fitAddon);
      terminal.open(ref.current);
      fitAddon.fit();
      terminal.focus();
      if (props.withHelp) {
        terminal.write("To see available commands\r\n");
        terminal.write("type 'help' and hit ENTER or RETURN\r\n\r\n");
      }
      if (isAndroid) {
        terminal.write("guest@mamadevops.com ~$ ");
        terminal.write("\x1b[?25l"); // remove cursor

        let androidCommand = "";
        let backspaceCount = 0;
        terminal.onData((data) => {
          if (encodeURIComponent(data) === "%7F") {
            // %7F is a delete character
            if (androidCommand.length > 0) {
              backspaceCount += 1;
              androidCommand = androidCommand.slice(0, -1 * backspaceCount);
              androidCommand += decodeURIComponent(" ".repeat(backspaceCount));
              terminal.write("\r" + "guest@mamadevops.com ~$ ");
              terminal.write(androidCommand);
            }
          } else if (encodeURIComponent(data) === "%0D") {
            // if it's carriage return, do nothing since it has been handled in onKey
          } else {
            if (backspaceCount > 0) {
              androidCommand = androidCommand.slice(0, -1 * backspaceCount);
              backspaceCount = 0;
            }

            androidCommand += data;
            terminal.write("\r" + "guest@mamadevops.com ~$ ");
            terminal.write(androidCommand);
          }
        });

        terminal.onKey((e) => {
          const ev = e.domEvent;

          if (ev.key === "Enter") {
            if (
              encodeURIComponent(androidCommand) === "%0D" ||
              androidCommand.trim().length === 0 // all whitespace
            ) {
              androidCommand = "";
            }

            executeCommand({ command: androidCommand, terminal, router });

            if (androidCommand === "reboot" || androidCommand === "shutdown") {
              setActiveDesktopApp("DesktopMainView");

              terminal.write("\r\n" + "guest@mamadevops.com ~$ ");
            } else if (androidCommand === "") {
              terminal.write("\r" + "guest@mamadevops.com ~$ ");
            } else {
              terminal.write("\r\n" + "guest@mamadevops.com ~$ ");
            }

            androidCommand = "";
          } else if (ev.key === "Backspace") {
            // do nothing just in case
            // since the backspace for android is handled in onData
          } else if (!checkIfArrowKey(e.key)) {
            androidCommand += e.key;

            terminal.write(e.key);
          }
        });
      } else {
        terminal.write("\r\n");
        terminal.write("guest@mamadevops.com ~$ ");
        terminal.onKey((e) => {
          const ev = e.domEvent;

          if (ev.key === "Enter") {
            executeCommand({ command, terminal, router });
            if (command === "reboot" || command === "shutdown") {
              setActiveDesktopApp("DesktopMainView");
              terminal.write("\r\n" + "guest@mamadevops.com ~$ ");
            } else if (command === "") {
              terminal.write("guest@mamadevops.com ~$ ");
            } else {
              terminal.write("\r\n" + "guest@mamadevops.com ~$ ");
            }
            command = "";
          } else if (ev.key === "Backspace") {
            if (command !== "") {
              command = command.slice(0, -1);
              terminal.write("\b \b");
            }
          } else if (!checkIfArrowKey(e.key)) {
            command += e.key;
            terminal.write(e.key);
          }
        });
      }
    }
  }, [props.withHelp, ref, router, setActiveDesktopApp, currentTheme]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (terminalRef.current) {
        terminalRef.current.dispose();
      }
    };
  }, []);

  return <Container ref={ref} bgColor={themeConfig.terminal?.background || "black"} w="100%" />;
}
