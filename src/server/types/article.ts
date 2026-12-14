// types/article.ts

/**
 * Content block for a standard text paragraph.
 */
export interface ParagraphContent {
    type: 'paragraph';
    text: string;
}

/**
 * Content block for a bulleted or numbered list.
 */
export interface ListContent {
    type: 'list';
    ordered: boolean;
    items: string[];
}

/**
 * Content block for a call-to-action link.
 */
export interface CallToActionContent {
    type: 'callToAction';
    text: string;
    url: string;
}

/**
 * Content block for a highlighted quote.
 */
export interface QuoteContent {
    type: 'quote';
    text: string;
}

/**
 * Content block for a figure or image, stored under /public/blog.
 */
export interface ImageContent {
    type: 'image';
    src: string;
    alt: string;
    caption?: string;
}

/**
 * One source in a references list. The url is optional.
 */
export interface ReferenceItem {
    text: string;
    url?: string;
}

/**
 * Content block for a list of sources, shown with links.
 */
export interface ReferencesContent {
    type: 'references';
    references: ReferenceItem[];
}

// A union type representing any possible content block
export type ArticleContentBlock =
    | ParagraphContent
    | ListContent
    | CallToActionContent
    | QuoteContent
    | ImageContent
    | ReferencesContent;

/**
 * A section of the article, which can contain multiple content blocks.
 * It may or may not have a heading.
 */
export interface ArticleSection {
    type: 'section';
    heading: string | null;
    content: ArticleContentBlock[];
}

/**
 * The author's information.
 */
export interface ArticleAuthor {
    name: string;
    followers: number;
}

/**
 * The main Article document structure.
 */
export interface Article {
    _id: string;
    title: string;
    author: ArticleAuthor;
    publicationDate: string; // Using string for ISO 8601 date
    slug: string;
    article: ArticleSection[];
    tags?: string[]; // Optional tags field
    summary?: string; // Short standfirst, also used as the page description
    category?: string; // Label shown above the title
    authorBio?: string;
    featuredImage?: { src: string; alt: string };
    firstPublished?: FirstPublished; // Where the article first appeared
}

/**
 * Where an article was first published, for example a magazine issue.
 */
export interface FirstPublished {
    publication: string;
    issue: string;
    url?: string;
}
