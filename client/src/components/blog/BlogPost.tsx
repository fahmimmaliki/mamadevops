import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Heading,
  Text,
  VStack,
  HStack,
  Badge,
  Avatar,
  Button,
  IconButton,
  useColorModeValue,
  Progress,
  Divider,
  Flex,
  Spacer,
  Image,
} from '@chakra-ui/react';
import {
  ArrowBackIcon,
  TimeIcon,
  ExternalLinkIcon,
  CloseIcon,
} from '@chakra-ui/icons';
import { BlogPost as BlogPostType } from '@/lib/blog';
import { formatDate, formatReadingTime } from '@/lib/blog';
import { Markdown } from '@/components/shared/Markdown';

export interface BlogPostProps {
  post: BlogPostType;
  onBack: () => void;
  onClose?: () => void;
}

export const BlogPost: React.FC<BlogPostProps> = ({ post, onBack, onClose }) => {
  const [readingProgress, setReadingProgress] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  // Calculate reading progress
  useEffect(() => {
    const handleScroll = () => {
      if (contentRef.current) {
        const element = contentRef.current;
        const totalHeight = element.scrollHeight - element.clientHeight;
        const currentScroll = element.scrollTop;
        const progress = totalHeight > 0 ? (currentScroll / totalHeight) * 100 : 0;
        setReadingProgress(Math.min(100, Math.max(0, progress)));
      }
    };

    const element = contentRef.current;
    if (element) {
      element.addEventListener('scroll', handleScroll);
      return () => element.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <Box
      minH="100vh"
      bg={useColorModeValue('gray.50', 'gray.900')}
      p={6}
      position="relative"
    >
      {/* Reading Progress Bar */}
      <Progress
        value={readingProgress}
        size="sm"
        colorScheme="debian"
        position="fixed"
        top="0"
        left="0"
        right="0"
        zIndex="10"
        borderRadius="0"
      />

      {/* Header */}
      <Box
        bg={bgColor}
        border="1px solid"
        borderColor={borderColor}
        borderRadius="lg"
        p={6}
        mb={6}
        boxShadow="sm"
      >
        <VStack spacing={4} align="stretch">
          {/* Navigation */}
          <HStack spacing={4}>
            <Button
              leftIcon={<ArrowBackIcon />}
              onClick={onBack}
              variant="ghost"
              size="sm"
            >
              Back to Posts
            </Button>
            <Spacer />
            {onClose && (
              <IconButton
                aria-label="Close blog"
                icon={<CloseIcon />}
                onClick={onClose}
                variant="ghost"
                size="sm"
              />
            )}
          </HStack>

          <Divider />

          {/* Post Header */}
          <VStack spacing={4} align="stretch">
            {/* Title */}
            <Heading size="xl" lineHeight="tight">
              {post.title}
            </Heading>

            {/* Meta Information */}
            <HStack spacing={6} wrap="wrap">
              <HStack spacing={3}>
                <Avatar
                  size="md"
                  name={post.author.name}
                  src={post.author.avatar}
                />
                <Box>
                  <Text fontWeight="medium">{post.author.name}</Text>
                  <Text fontSize="sm" color="gray.500">
                    {formatDate(post.publishedAt)}
                  </Text>
                </Box>
              </HStack>

              <HStack spacing={4} color="gray.500">
                <HStack spacing={1}>
                  <TimeIcon />
                  <Text fontSize="sm">{formatReadingTime(post.readingTime)}</Text>
                </HStack>
                <Badge
                  colorScheme={post.source === 'devto' ? 'blue' : 'green'}
                  variant="subtle"
                >
                  {post.source === 'devto' ? 'DEV.to' : 'Internal'}
                </Badge>
              </HStack>
            </HStack>

            {/* Tags */}
            {post.tags.length > 0 && (
              <HStack spacing={2} wrap="wrap">
                {post.tags.map(tag => (
                  <Badge
                    key={tag}
                    colorScheme="debian"
                    variant="solid"
                    px={3}
                    py={1}
                  >
                    {tag}
                  </Badge>
                ))}
              </HStack>
            )}

            {/* Excerpt */}
            {post.excerpt && (
              <Text fontSize="lg" color="gray.600" fontStyle="italic">
                {post.excerpt}
              </Text>
            )}

            {/* Cover Image */}
            {post.coverImage && (
              <Box borderRadius="lg" overflow="hidden" mt={4}>
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  w="full"
                  maxH="400px"
                  objectFit="cover"
                />
              </Box>
            )}

            {/* External Link */}
            {post.canonicalUrl && (
              <Button
                as="a"
                href={post.canonicalUrl}
                target="_blank"
                rel="noopener noreferrer"
                rightIcon={<ExternalLinkIcon />}
                colorScheme="blue"
                variant="outline"
                size="sm"
                alignSelf="flex-start"
              >
                View Original
              </Button>
            )}
          </VStack>
        </VStack>
      </Box>

      {/* Post Content */}
      <Box
        ref={contentRef}
        bg={bgColor}
        border="1px solid"
        borderColor={borderColor}
        borderRadius="lg"
        p={8}
        boxShadow="sm"
        maxH="calc(100vh - 300px)"
        overflowY="auto"
        sx={{
          '&::-webkit-scrollbar': {
            width: '8px',
          },
          '&::-webkit-scrollbar-track': {
            background: useColorModeValue('gray.100', 'gray.700'),
            borderRadius: '4px',
          },
          '&::-webkit-scrollbar-thumb': {
            background: useColorModeValue('gray.300', 'gray.600'),
            borderRadius: '4px',
          },
          '&::-webkit-scrollbar-thumb:hover': {
            background: useColorModeValue('gray.400', 'gray.500'),
          },
        }}
      >
        <Box className="blog-content">
          <Markdown>{post.content}</Markdown>
        </Box>
      </Box>

      {/* Footer */}
      <Box mt={6} textAlign="center">
        <Button
          leftIcon={<ArrowBackIcon />}
          onClick={onBack}
          variant="outline"
        >
          Back to All Posts
        </Button>
      </Box>
    </Box>
  );
};