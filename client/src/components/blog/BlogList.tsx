import React, { useState, useMemo } from 'react';
import {
  Box,
  Grid,
  Heading,
  Text,
  VStack,
  HStack,
  Button,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  Badge,
  useColorModeValue,
  IconButton,
  Flex,
  Spacer,
} from '@chakra-ui/react';
import { SearchIcon, CloseIcon } from '@chakra-ui/icons';
import { BlogPost, BlogSource } from '@/lib/blog';
import { BlogPostCard } from './BlogPostCard';
import { BlogNavigation } from './BlogNavigation';

export interface BlogListProps {
  posts: BlogPost[];
  onPostSelect: (post: BlogPost) => void;
  onClose?: () => void;
}

export const BlogList: React.FC<BlogListProps> = ({
  posts,
  onPostSelect,
  onClose,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [sourceFilter, setSourceFilter] = useState<BlogSource | 'all'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 9;

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  // Get unique tags from all posts
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    posts.forEach(post => {
      post.tags.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, [posts]);

  // Filter and search posts
  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesSearch = searchQuery === '' ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesTag = selectedTag === '' || post.tags.includes(selectedTag);
      const matchesSource = sourceFilter === 'all' || post.source === sourceFilter;

      return matchesSearch && matchesTag && matchesSource;
    });
  }, [posts, searchQuery, selectedTag, sourceFilter]);

  // Paginate posts
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1); // Reset to first page when searching
  };

  const handleTagSelect = (tag: string) => {
    setSelectedTag(tag === selectedTag ? '' : tag);
    setCurrentPage(1);
  };

  const handleSourceChange = (source: BlogSource | 'all') => {
    setSourceFilter(source);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedTag('');
    setSourceFilter('all');
    setCurrentPage(1);
  };

  return (
    <Box minH="100vh" bg={useColorModeValue('gray.50', 'gray.900')} p={6}>
      {/* Header */}
      <VStack spacing={6} align="stretch" maxW="1200px" mx="auto">
        <Flex align="center" justify="space-between">
          <Heading size="xl" color="debian.500">
            My Blog
          </Heading>
          {onClose && (
            <IconButton
              aria-label="Close blog"
              icon={<CloseIcon />}
              onClick={onClose}
              variant="ghost"
            />
          )}
        </Flex>

        {/* Search and Filters */}
        <Box
          bg={bgColor}
          p={6}
          borderRadius="lg"
          border="1px solid"
          borderColor={borderColor}
          boxShadow="sm"
        >
          <VStack spacing={4} align="stretch">
            {/* Search */}
            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <SearchIcon color="gray.400" />
              </InputLeftElement>
              <Input
                placeholder="Search posts..."
                value={searchQuery}
                onChange={handleSearchChange}
                bg={useColorModeValue('white', 'gray.700')}
              />
            </InputGroup>

            {/* Filters */}
            <HStack spacing={4} wrap="wrap">
              <Select
                placeholder="All sources"
                value={sourceFilter}
                onChange={(e) => handleSourceChange(e.target.value as BlogSource | 'all')}
                maxW="150px"
              >
                <option value="all">All sources</option>
                <option value="internal">Internal</option>
                <option value="devto">Dev.to</option>
              </Select>

              <Box>
                <Text fontSize="sm" fontWeight="medium" mb={2}>
                  Filter by tag:
                </Text>
                <HStack spacing={2} wrap="wrap">
                  {allTags.slice(0, 8).map(tag => (
                    <Badge
                      key={tag}
                      cursor="pointer"
                      onClick={() => handleTagSelect(tag)}
                      bg={selectedTag === tag ? 'debian.500' : 'gray.100'}
                      color={selectedTag === tag ? 'white' : 'gray.700'}
                      _hover={{ bg: selectedTag === tag ? 'debian.600' : 'gray.200' }}
                      px={3}
                      py={1}
                      borderRadius="full"
                    >
                      {tag}
                    </Badge>
                  ))}
                </HStack>
              </Box>

              {(searchQuery || selectedTag || sourceFilter !== 'all') && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={clearFilters}
                  leftIcon={<CloseIcon />}
                >
                  Clear filters
                </Button>
              )}
            </HStack>
          </VStack>
        </Box>

        {/* Results count */}
        <Text color="gray.600" fontSize="sm">
          {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''} found
        </Text>

        {/* Posts Grid */}
        {paginatedPosts.length > 0 ? (
          <Grid
            templateColumns={{
              base: '1fr',
              md: 'repeat(2, 1fr)',
              lg: 'repeat(3, 1fr)',
            }}
            gap={6}
          >
            {paginatedPosts.map(post => (
              <BlogPostCard
                key={post.id}
                post={post}
                onClick={() => onPostSelect(post)}
              />
            ))}
          </Grid>
        ) : (
          <Box textAlign="center" py={12}>
            <Text fontSize="lg" color="gray.500">
              No posts found matching your criteria.
            </Text>
            <Button mt={4} onClick={clearFilters} variant="outline">
              Clear filters
            </Button>
          </Box>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <BlogNavigation
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </VStack>
    </Box>
  );
};