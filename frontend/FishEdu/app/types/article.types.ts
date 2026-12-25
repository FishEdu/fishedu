export type ArticleLanguage = "pl" | "en";

export type ArticleMark = {
  type: "bold" | "italic" | "underline" | "strike";
};

export type ArticleNode = {
  type: string;
  text?: string;
  marks?: ArticleMark[];
  attrs?: {
    src?: string;
    alt?: string;
    title?: string;
    level?: number;
    href?: string;
    start?: number;
    [key: string]: unknown;
  };
  content?: ArticleNode[];
};

export type Article = {
  id: number;
  title: string;
  language: ArticleLanguage;
  content: {
    type: "doc";
    content: ArticleNode[];
  };
  isPublished: boolean;
  createdAt: string;
  modifiedAt: string | null;
  articleTags: {
    id: number;
    name: string;
    language: ArticleLanguage;
  }[];
};