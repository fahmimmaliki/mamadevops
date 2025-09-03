import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Flex,
  Spinner,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  Button,
  useToast,
} from '@chakra-ui/react';
import { BlogService, BlogPost } from '@/lib/blog';
import { BlogBookUI, BlogList, BlogPostView } from './index';

export interface BlogAppProps {
  onClose?: () => void;
}

export const BlogApp: React.FC<BlogAppProps> = ({ onClose }) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [currentView, setCurrentView] = useState<'list' | 'post'>('list');
  const [blogService] = useState(() => new BlogService());
  const toast = useToast();

  const fetchPosts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedPosts = await blogService.getAllPosts();
      setPosts(fetchedPosts);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch posts';
      setError(errorMessage);
      toast({
        title: 'Error loading posts',
        description: errorMessage,
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  }, [blogService, toast]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handlePostSelect = (post: BlogPost) => {
    setSelectedPost(post);
    setCurrentView('post');
  };

  const handleBackToList = () => {
    setSelectedPost(null);
    setCurrentView('list');
  };

  const handleRetry = () => {
    fetchPosts();
  };

  if (loading) {
    return (
      <BlogBookUI>
        <Flex
          direction="column"
          align="center"
          justify="center"
          minH="400px"
          p={8}
        >
          <Spinner size="xl" color="debian.500" mb={4} />
          <Box textAlign="center">
            Loading blog posts...
          </Box>
        </Flex>
      </BlogBookUI>
    );
  }

  if (error) {
    return (
      <BlogBookUI>
        <Flex
          direction="column"
          align="center"
          justify="center"
          minH="400px"
          p={8}
        >
          <Alert status="error" maxW="md" borderRadius="md">
            <AlertIcon />
            <Box>
              <AlertTitle>Failed to load posts!</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Box>
          </Alert>
          <Button
            mt={4}
            colorScheme="debian"
            onClick={handleRetry}
          >
            Try Again
          </Button>
        </Flex>
      </BlogBookUI>
    );
  }

  return (
    <BlogBookUI>
      {currentView === 'list' ? (
        <BlogList
          posts={posts}
          onPostSelect={handlePostSelect}
          onClose={onClose}
        />
      ) : (
        <BlogPostView
          post={selectedPost!}
          onBack={handleBackToList}
          onClose={onClose}
        />
      )}
    </BlogBookUI>
  );
};