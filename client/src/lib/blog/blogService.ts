import { DevToApiClient } from './devtoApi';
import { MarkdownParser } from './markdownParser';
import type { BlogPost, BlogSource } from './types';

export class BlogServiceError extends Error {
  constructor(message: string, public source?: string) {
    super(message);
    this.name = 'BlogServiceError';
  }
}

export class BlogService {
  private devtoClient: DevToApiClient;
  private cache = new Map<string, { data: BlogPost[]; timestamp: number }>();
  private readonly cacheDuration: number;
  private readonly source: BlogSource;
  private readonly devtoUsername: string;
  private readonly maxPosts: number;

  constructor(options: {
    cacheDuration?: number;
    source?: BlogSource;
    devtoUsername?: string;
    maxPosts?: number;
  } = {}) {
    // Handle environment variables with fallbacks
    const cacheDurationEnv = typeof process !== 'undefined' && process.env ? process.env.NEXT_PUBLIC_BLOG_CACHE_DURATION : undefined;
    const sourceEnv = typeof process !== 'undefined' && process.env ? process.env.NEXT_PUBLIC_BLOG_SOURCE : undefined;
    const usernameEnv = typeof process !== 'undefined' && process.env ? process.env.NEXT_PUBLIC_DEVTO_USERNAME : undefined;
    const maxPostsEnv = typeof process !== 'undefined' && process.env ? process.env.NEXT_PUBLIC_DEVTO_MAX_POSTS : undefined;

    this.cacheDuration = options.cacheDuration ||
      (cacheDurationEnv ? parseInt(cacheDurationEnv) : 30 * 60 * 1000); // 30 minutes
    this.source = options.source ||
      (sourceEnv as BlogSource) || 'both';
    this.devtoUsername = options.devtoUsername ||
      usernameEnv || 'fahmimmaliki';
    this.maxPosts = options.maxPosts ||
      (maxPostsEnv ? parseInt(maxPostsEnv) : 10);

    this.devtoClient = new DevToApiClient(this.cacheDuration);
  }

  private isCacheValid(timestamp: number): boolean {
    return Date.now() - timestamp < this.cacheDuration;
  }

  private getCacheKey(): string {
    return `blog_posts_${this.source}_${this.devtoUsername}_${this.maxPosts}`;
  }

  /**
   * Fetch all blog posts based on configured sources
   */
  async getAllPosts(): Promise<BlogPost[]> {
    const cacheKey = this.getCacheKey();
    const cached = this.cache.get(cacheKey);

    if (cached && this.isCacheValid(cached.timestamp)) {
      return cached.data;
    }

    try {
      const posts: BlogPost[] = [];

      // Fetch internal posts if source includes 'internal'
      if (this.source === 'internal' || this.source === 'both') {
        const internalPosts = await this.getInternalPosts();
        posts.push(...internalPosts);
      }

      // Fetch dev.to posts if source includes 'devto'
      if (this.source === 'devto' || this.source === 'both') {
        const devtoPosts = await this.getDevToPosts();
        posts.push(...devtoPosts);
      }

      // Sort posts by published date (newest first)
      posts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

      // Cache the result
      this.cache.set(cacheKey, {
        data: posts,
        timestamp: Date.now(),
      });

      return posts;
    } catch (error) {
      throw new BlogServiceError(
        `Failed to fetch blog posts: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'blog-service'
      );
    }
  }

  /**
   * Fetch posts by tag
   */
  async getPostsByTag(tag: string): Promise<BlogPost[]> {
    const allPosts = await this.getAllPosts();
    return allPosts.filter(post =>
      post.tags.some(postTag => postTag.toLowerCase() === tag.toLowerCase())
    );
  }

  /**
   * Get a single post by slug
   */
  async getPostBySlug(slug: string): Promise<BlogPost | null> {
    const allPosts = await this.getAllPosts();
    return allPosts.find(post => post.slug === slug) || null;
  }

  /**
   * Fetch internal posts from markdown files
   */
  private async getInternalPosts(): Promise<BlogPost[]> {
    try {
      // Return cached internal posts if available
      if (this.internalPostsCache.length > 0) {
        return this.internalPostsCache;
      }

      // For client-side usage, we'll load posts from public assets
      // In a production app, this would be handled server-side or at build time
      const posts: BlogPost[] = [];

      // Load the sample post
      try {
        // Use full URL for server-side requests
        const baseUrl = typeof window === 'undefined' ? 'http://localhost:3090' : '';
        const url = `${baseUrl}/content/blog/posts/welcome-to-mama-devops.md`;
        const response = await fetch(url);

        if (response.ok) {
          const content = await response.text();
          const markdownPost = MarkdownParser.parseMarkdownFile(content, 'welcome-to-mama-devops.md');
          const blogPost = MarkdownParser.transformToBlogPost(markdownPost);
          posts.push(blogPost);
        }
      } catch (error) {
        console.warn('Failed to load sample post:', error);
      }

      this.internalPostsCache = posts;
      return posts;
    } catch (error) {
      console.warn('Failed to fetch internal posts:', error);
      return [];
    }
  }

  /**
   * Set internal posts (for use with pre-processed data)
   */
  setInternalPosts(posts: BlogPost[]): void {
    // This allows setting internal posts from pre-processed data
    // Useful for static generation or when posts are fetched server-side
    this.internalPostsCache = posts;
  }

  private internalPostsCache: BlogPost[] = [];

  /**
   * Fetch posts from dev.to
   */
  private async getDevToPosts(): Promise<BlogPost[]> {
    try {
      const devtoPosts = await this.devtoClient.fetchUserPosts(this.devtoUsername, this.maxPosts);
      return devtoPosts.map(post => this.devtoClient.transformToBlogPost(post));
    } catch (error) {
      console.warn('Failed to fetch dev.to posts:', error);
      return [];
    }
  }

  /**
   * Clear all caches
   */
  clearCache(): void {
    this.cache.clear();
    this.devtoClient.clearCache();
  }

  /**
   * Get blog statistics
   */
  async getBlogStats(): Promise<{
    totalPosts: number;
    internalPosts: number;
    devtoPosts: number;
    totalTags: number;
    uniqueTags: string[];
  }> {
    const posts = await this.getAllPosts();
    const internalPosts = posts.filter(post => post.source === 'internal');
    const devtoPosts = posts.filter(post => post.source === 'devto');

    const allTags = posts.flatMap(post => post.tags);
    const uniqueTags = Array.from(new Set(allTags));

    return {
      totalPosts: posts.length,
      internalPosts: internalPosts.length,
      devtoPosts: devtoPosts.length,
      totalTags: allTags.length,
      uniqueTags,
    };
  }

  /**
   * Search posts by query
   */
  async searchPosts(query: string): Promise<BlogPost[]> {
    const posts = await this.getAllPosts();
    const lowercaseQuery = query.toLowerCase();

    return posts.filter(post =>
      post.title.toLowerCase().includes(lowercaseQuery) ||
      post.excerpt.toLowerCase().includes(lowercaseQuery) ||
      post.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery)) ||
      post.content.toLowerCase().includes(lowercaseQuery)
    );
  }
}