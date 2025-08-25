export type WPPost = {
  id: number;
  date: string;
  slug: string;
  link?: string;
  title: { rendered: string };
  excerpt?: { rendered: string };
  content?: { rendered: string };
  _embedded?: any;
};

export type SimplePost = {
  id: number;
  date: string;
  title: string;
  excerpt?: string;
  image?: string;
};