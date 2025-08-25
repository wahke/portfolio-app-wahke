import { CONFIG } from "../config";
import type { WPPost, SimplePost } from "./types";

function buildUrl(path: string, params: Record<string, string | number | undefined> = {}) {
  const url = new URL(`${CONFIG.wordpressBaseUrl}${path}`);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== "") url.searchParams.append(k, String(v));
  });
  return url.toString();
}

function mapPost(p: WPPost): SimplePost {
  const image = p._embedded?.["wp:featuredmedia"]?.[0]?.source_url as string | undefined;
  return {
    id: p.id,
    date: p.date,
    title: p.title?.rendered ?? "",
    excerpt: p.excerpt?.rendered,
    image,
  };
}

export async function fetchPosts({ page = 1, lang }: { page?: number; lang?: string }) {
  const params: any = {
    per_page: CONFIG.postsPerPage,
    page,
    _embed: 1,
    orderby: "date",
    order: "desc",
  };
  if (lang && CONFIG.languageQueryParam) params[CONFIG.languageQueryParam] = lang;

  const url = buildUrl("/wp-json/wp/v2/posts", params);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`WP fetchPosts failed: ${res.status}`);
  const data = (await res.json()) as WPPost[];
  return data.map(mapPost);
}

export async function fetchPost(id: number) {
  const url = buildUrl(`/wp-json/wp/v2/posts/${id}`, { _embed: 1 });
  const res = await fetch(url);
  if (!res.ok) throw new Error(`WP fetchPost failed: ${res.status}`);
  const p = (await res.json()) as WPPost;
  return { ...mapPost(p), content: p.content?.rendered };
}