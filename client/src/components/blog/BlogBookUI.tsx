import React from 'react';
import {
  Box,
  Flex,
  VStack,
  HStack,
  Text,
  IconButton,
  useColorModeValue,
} from '@chakra-ui/react';
import { ChevronLeftIcon, ChevronRightIcon } from '@chakra-ui/icons';

export interface BlogBookUIProps {
  children: React.ReactNode;
  showSpine?: boolean;
  spinePosts?: Array<{ title: string; slug: string }>;
  onSpinePostClick?: (slug: string) => void;
  currentPostSlug?: string;
}

// Page turn animation styles
const pageTurnStyles = {
  animation: 'pageTurn 0.6s ease-in-out',
};

// Book spine styling
const BookSpine: React.FC<{
  posts: Array<{ title: string; slug: string }>;
  onPostClick: (slug: string) => void;
  currentPostSlug?: string;
}> = ({ posts, onPostClick, currentPostSlug }) => {
  const spineBg = useColorModeValue('gray.100', 'gray.700');
  const activeBg = useColorModeValue('debian.100', 'debian.600');

  return (
    <Box
      position="fixed"
      left="0"
      top="0"
      bottom="0"
      width="60px"
      bg={spineBg}
      borderRight="2px solid"
      borderRightColor={useColorModeValue('gray.200', 'gray.600')}
      zIndex="10"
      boxShadow="2xl"
      overflowY="auto"
      css={{
        '&::-webkit-scrollbar': {
          width: '4px',
        },
        '&::-webkit-scrollbar-track': {
          background: 'transparent',
        },
        '&::-webkit-scrollbar-thumb': {
          background: useColorModeValue('gray.300', 'gray.600'),
          borderRadius: '2px',
        },
      }}
    >
      <VStack spacing={1} p={2} align="stretch">
        {posts.map((post, index) => (
          <Box
            key={post.slug}
            p={2}
            borderRadius="sm"
            cursor="pointer"
            bg={currentPostSlug === post.slug ? activeBg : 'transparent'}
            _hover={{
              bg: useColorModeValue('gray.200', 'gray.600'),
            }}
            onClick={() => onPostClick(post.slug)}
            sx={{
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
              transform: 'rotate(180deg)',
            }}
            fontSize="xs"
            fontWeight={currentPostSlug === post.slug ? 'bold' : 'normal'}
            whiteSpace="nowrap"
            overflow="hidden"
            textOverflow="ellipsis"
            maxH="120px"
            display="flex"
            alignItems="center"
            justifyContent="center"
            title={post.title}
          >
            {post.title}
          </Box>
        ))}
      </VStack>
    </Box>
  );
};

// Reading progress indicator
const ReadingProgress: React.FC<{ progress: number }> = ({ progress }) => {
  return (
    <Box
      position="fixed"
      top="0"
      left="60px"
      right="0"
      height="3px"
      bg={useColorModeValue('gray.200', 'gray.600')}
      zIndex="5"
    >
      <Box
        height="100%"
        bg="debian.500"
        width={`${progress}%`}
        transition="width 0.3s ease"
      />
    </Box>
  );
};

// Cover page design
const CoverPage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const coverBg = useColorModeValue(
    'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
    'linear-gradient(135deg, #1a202c 0%, #2d3748 100%)'
  );

  return (
    <Box
      minH="100vh"
      bg={coverBg}
      p={8}
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      <Box
        bg={useColorModeValue('white', 'gray.800')}
        p={12}
        borderRadius="xl"
        boxShadow="2xl"
        border="2px solid"
        borderColor={useColorModeValue('gray.200', 'gray.600')}
        textAlign="center"
        maxW="md"
        w="full"
      >
        {children}
      </Box>
    </Box>
  );
};

export const BlogBookUI: React.FC<BlogBookUIProps> = ({
  children,
  showSpine = false,
  spinePosts = [],
  onSpinePostClick,
  currentPostSlug,
}) => {
  const [isAnimating, setIsAnimating] = React.useState(false);
  const bgColor = useColorModeValue('gray.50', 'gray.900');

  const handlePageTurn = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 600);
  };

  return (
    <Box
      minH="100vh"
      bg={bgColor}
      position="relative"
    >
      {/* Book spine */}
      {showSpine && spinePosts.length > 0 && (
        <BookSpine
          posts={spinePosts}
          onPostClick={onSpinePostClick || (() => {})}
          currentPostSlug={currentPostSlug}
        />
      )}

      {/* Reading progress */}
      <ReadingProgress progress={25} /> {/* This would be dynamic based on scroll */}

      {/* Main content */}
      <Box
        ml={showSpine ? '60px' : '0'}
        transition="margin-left 0.3s ease"
      >
        {children}
      </Box>

      {/* Page turn controls */}
      <Box
        position="fixed"
        bottom="20px"
        right="20px"
        zIndex="20"
      >
        <HStack spacing={2}>
          <IconButton
            aria-label="Previous page"
            icon={<ChevronLeftIcon />}
            size="sm"
            variant="outline"
            onClick={handlePageTurn}
            isDisabled={isAnimating}
          />
          <IconButton
            aria-label="Next page"
            icon={<ChevronRightIcon />}
            size="sm"
            variant="outline"
            onClick={handlePageTurn}
            isDisabled={isAnimating}
          />
        </HStack>
      </Box>
    </Box>
  );
};

// Export cover page component for use in other components
export { CoverPage };