import { PropsWithChildren } from "react";
import { Provider as ReduxProvider } from "react-redux";
import { ThemeProvider } from "@/components/ThemeProvider";
import ConnectionCheckerProvider from "@/ConnectionCheckerProvider";
import DragConstraintProvider from "@/DragConstraintProvider";
import store from "@/store";

export function Provider({
  children,
}: PropsWithChildren<Record<string, unknown>>) {
  return (
    <ReduxProvider store={store}>
      <ThemeProvider>
        <ConnectionCheckerProvider>
          <DragConstraintProvider>{children}</DragConstraintProvider>
        </ConnectionCheckerProvider>
      </ThemeProvider>
    </ReduxProvider>
  );
}
