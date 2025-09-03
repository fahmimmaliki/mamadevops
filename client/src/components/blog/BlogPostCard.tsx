import React from 'react';
import {
  Box,
  Heading,
  Text,
  VStack,
  HStack,
  Badge,
  Avatar,
  useColorModeValue,
  Icon,
  Image,
} from '@chakra-ui/react';
import { TimeIcon, ViewIcon } from '@chakra-ui/icons';
import { BlogPost } from '@/lib/blog';
import { formatDate, formatReadingTime } from '@/lib/blog';

export interface BlogPostCardProps {
  post: BlogPost;
  onClick: () => void;
}

export const BlogPostCard: React.FC<BlogPostCardProps> = ({ post, onClick }) => {
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');
  const hoverBg = useColorModeValue('gray.50', 'gray.700');

  return (
    <Box
      bg={bgColor}
      border="1px solid"
      borderColor={borderColor}
      borderRadius="lg"
      overflow="hidden"
      cursor="pointer"
      transition="all 0.2s"
      _hover={{
        transform: 'translateY(-2px)',
        boxShadow: 'lg',
        bg: hoverBg,
      }}
      onClick={onClick}
      h="full"
      display="flex"
      flexDirection="column"
    >
      {/* Cover Image */}
      {post.coverImage && (
        <Box position="relative" h="200px" overflow="hidden">
          <Image
            src={post.coverImage}
            alt={post.title}
            w="full"
            h="full"
            objectFit="cover"
            transition="transform 0.2s"
            _hover={{ transform: 'scale(1.05)' }}
          />
          <Box
            position="absolute"
            top="2"
            right="2"
            bg={post.source === 'devto' ? 'blue.500' : 'green.500'}
            color="white"
            px={2}
            py={1}
            borderRadius="md"
            fontSize="xs"
            fontWeight="bold"
          >
            {post.source === 'devto' ? 'DEV' : 'INT'}
          </Box>
        </Box>
      )}

      {/* Content */}
      <VStack p={6} spacing={4} align="stretch" flex={1}>
        {/* Title */}
        <Heading size="md" noOfLines={2} lineHeight="tight">
          {post.title}
        </Heading>

        {/* Excerpt */}
        <Text color="gray.600" fontSize="sm" noOfLines={3} lineHeight="tall">
          {post.excerpt}
        </Text>

        {/* Tags */}
        {post.tags.length > 0 && (
          <HStack spacing={2} wrap="wrap">
            {post.tags.slice(0, 3).map(tag => (
              <Badge
                key={tag}
                colorScheme="debian"
                variant="subtle"
                fontSize="xs"
                px={2}
                py={1}
              >
                {tag}
              </Badge>
            ))}
            {post.tags.length > 3 && (
              <Badge variant="outline" fontSize="xs" px={2} py={1}>
                +{post.tags.length - 3}
              </Badge>
            )}
          </HStack>
        )}

        {/* Meta Information */}
        <VStack spacing={2} align="stretch" mt="auto">
          {/* Author */}
          <HStack spacing={3}>
            <Avatar
              size="sm"
              name={post.author.name}
              src={post.author.avatar}
            />
            <Box flex={1}>
              <Text fontSize="sm" fontWeight="medium">
                {post.author.name}
              </Text>
              <Text fontSize="xs" color="gray.500">
                {formatDate(post.publishedAt)}
              </Text>
            </Box>
          </HStack>

          {/* Reading time and stats */}
          <HStack spacing={4} color="gray.500" fontSize="sm">
            <HStack spacing={1}>
              <Icon as={TimeIcon} />
              <Text>{formatReadingTime(post.readingTime)}</Text>
            </HStack>
            {post.source === 'devto' && (
              <HStack spacing={1}>
                <Icon as={ViewIcon} />
                <Text>DEV.to</Text>
              </HStack>
            )}
          </HStack>
        </VStack>
      </VStack>
    </Box>
  );
};