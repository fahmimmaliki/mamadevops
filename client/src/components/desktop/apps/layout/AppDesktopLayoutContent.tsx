import { CloseIcon } from "@chakra-ui/icons";
import { Flex, Icon, Text } from "@chakra-ui/react";
import type { BackgroundProps } from "@chakra-ui/system";
import { useEffect, useRef } from "react";
import type { PointerEvent, PropsWithChildren } from "react";
import { BiExitFullscreen, BiFullscreen } from "react-icons/bi";

type AppDesktopLayoutContentProps = {
  isFullScreen: boolean;
  title: string;
  bgColor?: BackgroundProps["bgColor"];
  noPadding?: boolean;
  onClickClose: () => void;
  onClickFullscreen: (isFullscreen: boolean) => void;
  onPointerDown?: (e: PointerEvent<HTMLParagraphElement>) => void;
};

export function AppDesktopLayoutContent({
  children,
  isFullScreen,
  title,
  bgColor,
  noPadding,
  onClickClose,
  onClickFullscreen,
  onPointerDown,
}: PropsWithChildren<AppDesktopLayoutContentProps>) {
  const windowRef = useRef<HTMLDivElement>(null);

  // Move keyboard/screen reader focus into the window when it opens
  useEffect(() => {
    // apps like the terminal focus themselves first; don't steal it
    if (!windowRef.current?.contains(document.activeElement)) {
      windowRef.current?.focus();
    }
  }, []);

  return (
    <Flex
      ref={windowRef}
      w="100%"
      h={isFullScreen ? "100%" : "726px"}
      flexDir="column"
      pb={isFullScreen ? "2.1rem" : 4}
      className="app-window"
      role="dialog"
      aria-label={title}
      tabIndex={-1}
      outline="none"
      onKeyDown={(e) => {
        // the terminal needs Escape for itself
        if (e.key === "Escape" && !(e.target as HTMLElement).closest(".xterm")) {
          onClickClose();
        }
      }}
    >
      <Flex
        position="relative"
        backgroundColor="primary"
        minHeight="35px"
        width="100%"
        borderTopRadius={isFullScreen ? "0" : "10px"}
        borderTop="1px solid"
        borderRight="1px solid"
        borderLeft="1px solid"
        borderColor="border"
        className="app-window-header"
        onPointerDown={(e) => {
          onPointerDown?.(e);
        }}
        onDoubleClick={() => onClickFullscreen(!isFullScreen)}
      >
        <Text
          display="flex"
          flexGrow={1}
          textAlign="center"
          alignItems="center"
          justifyContent="center"
          color="text"
          fontWeight="600"
          letterSpacing="wider"
          userSelect="none"
        >
          {title}
        </Text>
        <Flex
          pos="absolute"
          right={0}
          height="100%"
          borderTopRightRadius="10px"
        >
          <Flex
            as="button"
            type="button"
            aria-label={isFullScreen ? "Exit fullscreen" : "Fullscreen"}
            alignItems="center"
            cursor="pointer"
            onClick={() => {
              onClickFullscreen(!isFullScreen);
            }}
            _hover={{ bgColor: "secondary" }}
          >
            <Icon
              as={isFullScreen ? BiExitFullscreen : BiFullscreen}
              w={isFullScreen ? "20px" : "16px"}
              h={isFullScreen ? "20px" : "16px"}
              color="text"
              mr={5}
              ml={5}
            />
          </Flex>
          <Flex
            as="button"
            type="button"
            aria-label="Close"
            alignItems="center"
            cursor="pointer"
            onClick={onClickClose}
            _hover={{ bgColor: "secondary" }}
            borderTopRightRadius="10px"
          >
            <CloseIcon w={3} h={3} color="text" mr={5} ml={5} />
          </Flex>
        </Flex>
      </Flex>
      <Flex
        bgColor={bgColor ?? "surface"}
        borderBottomRadius={isFullScreen ? "0" : "10px"}
        p={noPadding ? 0 : 4}
        overflowY="auto"
        flexDir="column"
        h={isFullScreen ? "100%" : "unset"}
        minH="500px"
        cursor="default"
        className="app-window-content"
        // focusable so keyboard users can scroll long content
        tabIndex={0}
        border="1px solid"
        borderTop="none"
        borderColor="border"
      >
        {children}
      </Flex>
    </Flex>
  );
}
