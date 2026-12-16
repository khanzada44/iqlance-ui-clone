import { notFound } from "next/navigation";

import BlogDetail from "../../../components/pages/blog/BlogDetail";
import { blogs, blogList } from "../../../components/pages/blog/data"; // posts + listing cards

const SITE_URL = "https://devappgrid.com";

/* Slug saaf karo: "/blog/abc/", " ABC ", "abc%20" sab "abc" ban jayen */
const normSlug = (s) => {
  let v = String(s || "");
  try {
    v = decodeURIComponent(v);
  } catch {}
  return v.trim().toLowerCase().replace(/^\/?blog\//, "").replace(/^\/+|\/+$/g, "");
};

/* Sirf woh posts jin ka slug aur content dono hain */
const readyPosts = () =>
  (blogs || []).filter((b) => normSlug(b?.slug) && Array.isArray(b.content) && b.content.length > 0);

/* Pehle poori post (content wali); na mile to listing card (title + image) — taake har card ka page khule */
const findPost = (slug) => {
  const key = normSlug(slug);
  const full = readyPosts().find((b) => normSlug(b.slug) === key);
  if (full) return full;
  const card = (blogList || []).find((b) => normSlug(b?.slug) === key);
  if (!card) return null;
  const extra = (blogs || []).find((b) => normSlug(b?.slug) === key) || {};
  return { ...extra, ...card, content: [] };
};

const hasContent = (blog) => Array.isArray(blog?.content) && blog.content.length > 0;

/* Pehle paragraph se meta description (HTML hata kar, 155 characters) */
const makeDescription = (blog) => {
  if (blog.metaDescription) return blog.metaDescription;
  if (!hasContent(blog)) return `${blog.title} — read the latest insights from DevApp Grid.`;
  const first = (blog.content || [])
    .map((s) => `${s.text || ""} ${s.description || ""}`)
    .join(" ")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return first.length > 155 ? `${first.slice(0, 152).trim()}...` : first;
};

const absUrl = (src) => (!src ? undefined : /^https?:\/\//.test(src) ? src : `${SITE_URL}${src.startsWith("/") ? "" : "/"}${src}`);

// Static export: content wali har post + listing (blogList) ke har card ka page banta hai
export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = new Set(
    [...readyPosts(), ...(blogList || [])].map((b) => normSlug(b?.slug)).filter(Boolean)
  );
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = findPost(slug);
  if (!blog) return { title: "Blog not found | DevApp Grid" };

  const url = `${SITE_URL}/blog/${normSlug(blog.slug)}`;
  const title = blog.metaTitle || blog.title;
  const description = makeDescription(blog);
  const image = absUrl(blog.image);

  return {
    title,
    description,
    alternates: { canonical: url },
    // Jab tak article ka content nahi, Google is page ko index na kare
    ...(!hasContent(blog) && { robots: { index: false, follow: true } }),
    openGraph: {
      type: "article",
      url,
      title,
      description,
      siteName: "DevApp Grid",
      ...(image && { images: [{ url: image, alt: blog.title }] }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image && { images: [image] }),
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const blog = findPost(slug);
  if (!blog) notFound();

  const currentKey = normSlug(blog.slug);

  // Popular: post ke apne Popular (jin ka slug ho) — warna data.ts ki doosri posts
  let related = (blog.Popular || []).filter((p) => p?.slug && normSlug(p.slug) !== currentKey);
  if (related.length === 0) {
    related = readyPosts().filter((b) => normSlug(b.slug) !== currentKey);
  }
  related = related.slice(0, 4).map((p) => ({ ...p, slug: normSlug(p.slug) }));

  const url = `${SITE_URL}/blog/${currentKey}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: makeDescription(blog),
    ...(blog.image && { image: absUrl(blog.image) }),
    ...(!isNaN(Date.parse(blog.date)) && { datePublished: new Date(blog.date).toISOString().slice(0, 10) }),
    author: { "@type": blog.author && blog.author !== "DevApp Grid" ? "Person" : "Organization", name: blog.author || "DevApp Grid" },
    publisher: { "@type": "Organization", name: "DevApp Grid", url: SITE_URL },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <BlogDetail blog={blog} related={related} />
    </>
  );
}