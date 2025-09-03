import type { BlogPost } from './types';

/**
 * Calculate reading time based on word count
 * Average reading speed: 200 words per minute
 */
export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;

  // Remove markdown formatting and HTML tags for accurate word count
  const cleanContent = content
    .replace(/[#*_`~\[\]()]/g, '') // Remove markdown symbols
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .replace(/\n+/g, ' ') // Replace newlines with spaces
    .trim();

  const words = cleanContent.split(/\s+/).filter(word => word.length > 0).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

/**
 * Format reading time for display
 */
export function formatReadingTime(minutes: number): string {
  if (minutes === 1) {
    return '1 min read';
  }
  return `${minutes} min read`;
}

/**
 * Extract excerpt from content if not provided
 */
export function generateExcerpt(content: string, maxLength = 160): string {
  // Remove markdown formatting and HTML tags
  const cleanContent = content
    .replace(/[#*_`~\[\]()]/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/\n+/g, ' ')
    .trim();

  if (cleanContent.length <= maxLength) {
    return cleanContent;
  }

  // Find the last complete word within the limit
  const truncated = cleanContent.substring(0, maxLength);
  const lastSpaceIndex = truncated.lastIndexOf(' ');

  if (lastSpaceIndex > 0) {
    return truncated.substring(0, lastSpaceIndex) + '...';
  }

  return truncated + '...';
}

/**
 * Generate slug from title
 */
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
}

/**
 * Format date for display
 */
export function formatDate(dateString: string, options?: Intl.DateTimeFormatOptions): string {
  const date = new Date(dateString);

  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };

  return date.toLocaleDateString('en-US', options || defaultOptions);
}

/**
 * Check if a post is recently published (within last 7 days)
 */
export function isRecentPost(publishedAt: string, days = 7): boolean {
  const publishedDate = new Date(publishedAt);
  const now = new Date();
  const diffTime = now.getTime() - publishedDate.getTime();
  const diffDays = diffTime / (1000 * 60 * 60 * 24);

  return diffDays <= days;
}

/**
 * Sort posts by published date (newest first)
 */
export function sortPostsByDate(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) =>
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

/**
 * Group posts by year
 */
export function groupPostsByYear(posts: BlogPost[]): Record<string, BlogPost[]> {
  const grouped: Record<string, BlogPost[]> = {};

  posts.forEach(post => {
    const year = new Date(post.publishedAt).getFullYear().toString();
    if (!grouped[year]) {
      grouped[year] = [];
    }
    grouped[year].push(post);
  });

  // Sort years in descending order
  const sortedGrouped: Record<string, BlogPost[]> = {};
  Object.keys(grouped)
    .sort((a, b) => parseInt(b) - parseInt(a))
    .forEach(year => {
      sortedGrouped[year] = grouped[year];
    });

  return sortedGrouped;
}

/**
 * Get unique tags from posts
 */
export function getUniqueTags(posts: BlogPost[]): string[] {
  const allTags = posts.flatMap(post => post.tags);
  return Array.from(new Set(allTags)).sort();
}

/**
 * Filter posts by tag
 */
export function filterPostsByTag(posts: BlogPost[], tag: string): BlogPost[] {
  return posts.filter(post =>
    post.tags.some(postTag => postTag.toLowerCase() === tag.toLowerCase())
  );
}

/**
 * Search posts by query (searches in title, excerpt, content, and tags)
 */
export function searchPosts(posts: BlogPost[], query: string): BlogPost[] {
  const lowercaseQuery = query.toLowerCase();

  return posts.filter(post =>
    post.title.toLowerCase().includes(lowercaseQuery) ||
    post.excerpt.toLowerCase().includes(lowercaseQuery) ||
    post.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery)) ||
    post.content.toLowerCase().includes(lowercaseQuery)
  );
}

/**
 * Get related posts based on tags
 */
export function getRelatedPosts(post: BlogPost, allPosts: BlogPost[], limit = 3): BlogPost[] {
  const relatedPosts = allPosts.filter(p =>
    p.id !== post.id &&
    p.tags.some(tag => post.tags.includes(tag))
  );

  // Sort by number of matching tags, then by date
  return relatedPosts
    .sort((a, b) => {
      const aMatchingTags = a.tags.filter(tag => post.tags.includes(tag)).length;
      const bMatchingTags = b.tags.filter(tag => post.tags.includes(tag)).length;

      if (aMatchingTags !== bMatchingTags) {
        return bMatchingTags - aMatchingTags;
      }

      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    })
    .slice(0, limit);
}

/**
 * Validate blog post data
 */
export function validateBlogPost(post: Partial<BlogPost>): string[] {
  const errors: string[] = [];

  if (!post.title?.trim()) {
    errors.push('Title is required');
  }

  if (!post.slug?.trim()) {
    errors.push('Slug is required');
  }

  if (!post.excerpt?.trim()) {
    errors.push('Excerpt is required');
  }

  if (!post.content?.trim()) {
    errors.push('Content is required');
  }

  if (!post.publishedAt) {
    errors.push('Published date is required');
  } else {
    const publishedDate = new Date(post.publishedAt);
    if (isNaN(publishedDate.getTime())) {
      errors.push('Published date must be a valid date');
    }
  }

  if (!post.author?.name?.trim()) {
    errors.push('Author name is required');
  }

  if (!Array.isArray(post.tags)) {
    errors.push('Tags must be an array');
  }

  return errors;
}