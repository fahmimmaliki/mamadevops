import type { MarkdownPost, BlogPost } from './types';

export class MarkdownParseError extends Error {
  constructor(message: string, public filePath?: string) {
    super(message);
    this.name = 'MarkdownParseError';
  }
}

export class MarkdownParser {
  private static readonly FRONTMATTER_DELIMITER = '---';

  /**
   * Parse a markdown file with frontmatter
   */
  static parseMarkdownFile(content: string, filePath?: string): MarkdownPost {
    try {
      const lines = content.split('\n');
      let frontmatterStart = -1;
      let frontmatterEnd = -1;

      // Find frontmatter delimiters
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].trim() === this.FRONTMATTER_DELIMITER) {
          if (frontmatterStart === -1) {
            frontmatterStart = i;
          } else {
            frontmatterEnd = i;
            break;
          }
        }
      }

      if (frontmatterStart === -1 || frontmatterEnd === -1) {
        throw new MarkdownParseError(
          'Frontmatter not found or malformed. Expected --- delimiters.',
          filePath
        );
      }

      // Extract frontmatter and content
      const frontmatterLines = lines.slice(frontmatterStart + 1, frontmatterEnd);
      const contentLines = lines.slice(frontmatterEnd + 1);

      const frontmatterContent = frontmatterLines.join('\n');
      const markdownContent = contentLines.join('\n').trim();

      // Parse frontmatter as YAML
      const frontmatter = this.parseYAML(frontmatterContent);

      // Generate slug from filename if not provided
      const slug = frontmatter.slug || this.generateSlugFromPath(filePath || '');

      return {
        frontmatter,
        content: markdownContent,
        slug,
      };
    } catch (error) {
      if (error instanceof MarkdownParseError) {
        throw error;
      }
      throw new MarkdownParseError(
        `Failed to parse markdown file: ${error instanceof Error ? error.message : 'Unknown error'}`,
        filePath
      );
    }
  }

  /**
   * Simple YAML parser for frontmatter
   */
  private static parseYAML(content: string): MarkdownPost['frontmatter'] {
    const lines = content.split('\n');
    const result: Record<string, unknown> = {};

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;

      const colonIndex = line.indexOf(':');
      if (colonIndex === -1) continue;

      const key = line.substring(0, colonIndex).trim();
      let value = line.substring(colonIndex + 1).trim();

      // Handle arrays (tags)
      if (key === 'tags' && value.startsWith('[') && value.endsWith(']')) {
        value = value.slice(1, -1);
        result[key] = value.split(',').map((tag: string) => tag.trim().replace(/['"]/g, ''));
      }
      // Handle nested objects (author)
      else if (key.startsWith('author.')) {
        const authorKey = key.split('.')[1];
        if (!result.author) result.author = {};
        result.author[authorKey] = value.replace(/['"]/g, '');
      }
      // Handle regular values
      else {
        // Remove quotes if present
        if ((value.startsWith('"') && value.endsWith('"')) ||
            (value.startsWith("'") && value.endsWith("'"))) {
          value = value.slice(1, -1);
        }
        result[key] = value;
      }
    }

    return result as MarkdownPost['frontmatter'];
  }

  /**
   * Generate slug from file path
   */
  private static generateSlugFromPath(filePath: string): string {
    const fileName = filePath.split('/').pop() || '';
    return fileName.replace(/\.md$/, '').replace(/[^a-zA-Z0-9-_]/g, '-').toLowerCase();
  }

  /**
   * Transform MarkdownPost to BlogPost
   */
  static transformToBlogPost(markdownPost: MarkdownPost): BlogPost {
    const { frontmatter, content, slug } = markdownPost;

    return {
      id: slug,
      title: frontmatter.title,
      slug,
      excerpt: frontmatter.excerpt,
      content,
      publishedAt: frontmatter.publishedAt,
      updatedAt: frontmatter.updatedAt,
      tags: frontmatter.tags || [],
      readingTime: this.estimateReadingTime(content),
      coverImage: frontmatter.coverImage,
      canonicalUrl: frontmatter.canonicalUrl,
      source: 'internal',
      author: frontmatter.author || {
        name: 'Mama DevOps',
        avatar: '/images/mama-wip.png',
      },
    };
  }

  /**
   * Estimate reading time based on content
   */
  private static estimateReadingTime(content: string): number {
    // Average reading speed: 200 words per minute
    const wordsPerMinute = 200;
    // Remove markdown formatting for word count
    const cleanContent = content
      .replace(/[#*_`~[\]()]/g, '') // Remove markdown symbols
      .replace(/\n+/g, ' ') // Replace newlines with spaces
      .trim();
    const words = cleanContent.split(/\s+/).filter(word => word.length > 0).length;
    return Math.max(1, Math.ceil(words / wordsPerMinute));
  }

  /**
   * Validate frontmatter structure
   */
  static validateFrontmatter(frontmatter: MarkdownPost['frontmatter']): string[] {
    const errors: string[] = [];

    if (!frontmatter.title) {
      errors.push('Missing required field: title');
    }

    if (!frontmatter.publishedAt) {
      errors.push('Missing required field: publishedAt');
    }

    if (!frontmatter.excerpt) {
      errors.push('Missing required field: excerpt');
    }

    if (!frontmatter.author?.name) {
      errors.push('Missing required field: author.name');
    }

    return errors;
  }
}