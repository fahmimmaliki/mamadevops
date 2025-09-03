import type { DevToPost, BlogPost } from './types';

const DEVTO_API_BASE = 'https://dev.to/api';

export class DevToApiError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'DevToApiError';
  }
}

export class DevToApiClient {
  private cache = new Map<string, { data: DevToPost[]; timestamp: number }>();
  private readonly cacheDuration: number;

  constructor(cacheDuration = 30 * 60 * 1000) { // 30 minutes default
    this.cacheDuration = cacheDuration;
  }

  private isCacheValid(timestamp: number): boolean {
    return Date.now() - timestamp < this.cacheDuration;
  }

  private getCacheKey(username: string, perPage: number): string {
    return `${username}_${perPage}`;
  }

  async fetchUserPosts(username: string, perPage = 10): Promise<DevToPost[]> {
    const cacheKey = this.getCacheKey(username, perPage);
    const cached = this.cache.get(cacheKey);

    if (cached && this.isCacheValid(cached.timestamp)) {
      return cached.data;
    }

    try {
      const response = await fetch(
        `${DEVTO_API_BASE}/articles?username=${username}&per_page=${perPage}`,
        {
          headers: {
            'Accept': 'application/json',
            'User-Agent': 'MamaDevOps-Blog/1.0',
          },
        }
      );

      if (!response.ok) {
        throw new DevToApiError(
          `Failed to fetch posts from dev.to: ${response.statusText}`,
          response.status
        );
      }

      const posts: DevToPost[] = await response.json();

      // Cache the result
      this.cache.set(cacheKey, {
        data: posts,
        timestamp: Date.now(),
      });

      return posts;
    } catch (error) {
      if (error instanceof DevToApiError) {
        throw error;
      }
      throw new DevToApiError(
        `Network error while fetching posts: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  }

  async fetchPostById(id: number): Promise<DevToPost> {
    const cacheKey = `post_${id}`;
    const cached = this.cache.get(cacheKey);

    if (cached && this.isCacheValid(cached.timestamp)) {
      return cached.data[0];
    }

    try {
      const response = await fetch(`${DEVTO_API_BASE}/articles/${id}`, {
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'MamaDevOps-Blog/1.0',
        },
      });

      if (!response.ok) {
        throw new DevToApiError(
          `Failed to fetch post from dev.to: ${response.statusText}`,
          response.status
        );
      }

      const post: DevToPost = await response.json();

      // Cache the result
      this.cache.set(cacheKey, {
        data: [post],
        timestamp: Date.now(),
      });

      return post;
    } catch (error) {
      if (error instanceof DevToApiError) {
        throw error;
      }
      throw new DevToApiError(
        `Network error while fetching post: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  }

  transformToBlogPost(devtoPost: DevToPost): BlogPost {
    return {
      id: devtoPost.id.toString(),
      title: devtoPost.title,
      slug: devtoPost.slug,
      excerpt: devtoPost.description,
      content: devtoPost.body_html,
      publishedAt: devtoPost.published_at,
      updatedAt: devtoPost.edited_at,
      tags: devtoPost.tag_list,
      readingTime: this.estimateReadingTime(devtoPost.body_markdown),
      coverImage: devtoPost.cover_image,
      canonicalUrl: devtoPost.canonical_url,
      source: 'devto',
      author: {
        name: devtoPost.user.name,
        avatar: devtoPost.user.profile_image,
        bio: devtoPost.user.twitter_username ? `@${devtoPost.user.twitter_username}` : undefined,
      },
    };
  }

  private estimateReadingTime(content: string | null | undefined): number {
    // Average reading speed: 200 words per minute
    const wordsPerMinute = 200;

    if (!content) {
      // If no content, estimate based on description or use default
      return 3; // Default 3 minutes for posts without content
    }

    const words = content.trim().split(/\s+/).filter(word => word.length > 0).length;
    return Math.max(1, Math.ceil(words / wordsPerMinute));
  }

  clearCache(): void {
    this.cache.clear();
  }
}