export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  updatedAt?: string;
  tags: string[];
  readingTime: number;
  coverImage?: string;
  canonicalUrl?: string;
  source: 'internal' | 'devto';
  author: {
    name: string;
    avatar?: string;
    bio?: string;
  };
}

export interface DevToPost {
  id: number;
  title: string;
  description: string;
  readable_publish_date: string;
  published_at: string;
  last_comment_at?: string;
  tag_list: string[];
  tags: string;
  slug: string;
  path: string;
  url: string;
  canonical_url: string;
  comments_count: number;
  public_reactions_count: number;
  collection_id?: number;
  published_timestamp: string;
  last_comment_at_timestamp?: string;
  positive_reactions_count: number;
  cover_image?: string;
  social_image: string;
  canonical_url_2?: string;
  created_at: string;
  edited_at?: string;
  crossposted_at?: string;
  published: boolean;
  last_comment_at_2?: string;
  body_html: string;
  body_markdown: string;
  user: {
    name: string;
    username: string;
    twitter_username?: string;
    github_username?: string;
    user_id: number;
    website_url?: string;
    profile_image: string;
    profile_image_90: string;
  };
}

export interface MarkdownPost {
  frontmatter: {
    title: string;
    excerpt: string;
    publishedAt: string;
    updatedAt?: string;
    tags?: string[];
    coverImage?: string;
    canonicalUrl?: string;
    slug?: string;
    author: {
      name: string;
      avatar?: string;
      bio?: string;
    };
  };
  content: string;
  slug: string;
}

export type BlogSource = 'internal' | 'devto' | 'both';