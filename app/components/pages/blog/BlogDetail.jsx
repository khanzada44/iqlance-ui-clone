import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, Clock3 } from "lucide-react";

/* ================= Blog detail page (DevApp Grid theme: white + red) =================
   Sara data app/components/pages/blog/data.ts (blogsdetail) se aata hai.
   Har post: { slug, title, date, author, category, image, content: [{ heading, text, description }] }
*/

/* Galat closing tags (<strong/>, <p/>) theek karo, warna bold/style poore page par phail jata hai */
function fixHtml(html) {
  return String(html || "").replace(/<(strong|b|em|i|p|span|a|li|h3)\s*\/>/gi, "</$1>");
}

/* Andaza: kitne minute ki reading */
function readingMinutes(blog) {
  const words = (blog.content || [])
    .map((s) => `${s.heading || ""} ${s.text || ""} ${s.description || ""}`)
    .join(" ")
    .replace(/<[^>]*>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/* Content (HTML) ke andar ke elements theme ke mutabiq */
const ARTICLE_CLASSES = [
  "text-[15px] sm:text-base leading-8 text-gray-700",
  "[&_p]:mb-4 [&_strong]:font-semibold [&_strong]:text-gray-900",
  "[&_a]:font-semibold [&_a]:text-red-600 [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-red-700",
  "[&_a[class*=bg-]]:!text-white [&_a[class*=bg-]]:no-underline hover:[&_a[class*=bg-]]:!text-white",
  "[&_ul]:my-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:marker:text-red-600",
  "[&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:!text-gray-900",
  "[&_img]:my-6 [&_img]:w-full [&_img]:rounded-xl [&_img]:border [&_img]:border-gray-100",
  "[&_table]:my-6 [&_table]:w-full [&_table]:min-w-[560px] [&_table]:border-collapse [&_table]:overflow-hidden [&_table]:rounded-xl [&_table]:text-sm",
  "[&_thead_tr]:!bg-red-700 [&_th]:!border-red-800 [&_th]:!bg-red-700 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_th]:font-semibold [&_th]:!text-white",
  "[&_td]:!border-gray-200 [&_td]:px-4 [&_td]:py-3 [&_td]:align-top [&_tbody_tr:nth-child(even)]:bg-gray-50",
  "[&_button]:!bg-red-700 hover:[&_button]:!bg-red-600 [&_section]:!bg-gray-50 [&_section]:border [&_section]:border-gray-200",
].join(" ");

export default function BlogDetail({ blog, related = [] }) {
  const minutes = readingMinutes(blog);
  const hasContent = (blog.content || []).some((s) => s?.heading?.trim() || s?.text?.trim() || s?.description?.trim());
  const author = blog.author || "DevApp Grid";

  return (
    <div className="bg-white">
      {/* ================= HEADER ================= */}
      <header className="relative overflow-hidden border-b border-gray-100 bg-linear-to-b from-red-50/70 to-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-red-500/10 blur-3xl" />
        <div className="relative mx-auto w-[90%] max-w-5xl py-12 text-center md:py-16">
          <h1 className="mx-auto mt-5 max-w-4xl text-3xl font-extrabold leading-tight text-gray-900 [text-wrap:balance] md:text-5xl">
            {blog.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-gray-600">
            <span className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red-700 text-xs font-bold text-white">
                {author.trim().charAt(0).toUpperCase()}
              </span>
              <span className="font-semibold text-gray-900">{author}</span>
            </span>
            {blog.date && (
              <span className="flex items-center gap-1.5">
                <CalendarDays size={16} className="text-red-600" aria-hidden="true" />
                <time dateTime={!isNaN(Date.parse(blog.date)) ? new Date(blog.date).toISOString().slice(0, 10) : undefined}>
                  {blog.date}
                </time>
              </span>
            )}
            {hasContent && (
              <span className="flex items-center gap-1.5">
                <Clock3 size={16} className="text-red-600" aria-hidden="true" />
                {minutes} min read
              </span>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto w-[90%] max-w-7xl py-12 md:py-16">
        {/* Featured Image */}
        {blog.image && (
          <div className="mx-auto mb-12 w-full max-w-5xl overflow-hidden rounded-2xl border border-gray-100 shadow-xl md:mb-16">
            <img src={blog.image} alt={blog.title} className="w-full object-cover" />
          </div>
        )}

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* ================= ARTICLE ================= */}
          <article className="min-w-0 lg:col-span-8">
            {!hasContent && (
              <div className="rounded-2xl border border-gray-200 bg-gray-50 px-6 py-10 text-center sm:px-10">
                <p className="text-xs font-semibold uppercase tracking-wider text-red-700">Article coming soon</p>
                <h2 className="mt-3 text-2xl font-bold text-gray-900 [text-wrap:balance]">
                  We&apos;re putting the finishing touches on this article.
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
                  Want answers sooner? Talk to the DevApp Grid team and we&apos;ll walk you through it on a free call.
                </p>
                <Link href="/blog" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-red-700 hover:text-red-600">
                  <ArrowLeft size={16} /> Browse other articles
                </Link>
              </div>
            )}

            <div className="space-y-10">
              {(blog.content || []).map((section, index) => {
                const heading = section.heading?.trim();
                const text = section.text?.trim();
                const desc = section.description?.trim();
                if (!heading && !text && !desc) return null;
                return (
                  <section key={index} className="min-w-0">
                    {heading && (
                      <h2 className="mb-5 border-l-4 border-red-600 pl-4 text-2xl font-bold leading-snug text-gray-900 sm:text-3xl">
                        {heading}
                      </h2>
                    )}
                    {text && (
                      <div className={`overflow-x-auto ${ARTICLE_CLASSES}`} dangerouslySetInnerHTML={{ __html: fixHtml(text) }} />
                    )}
                    {desc && (
                      <div className={`mt-3 overflow-x-auto ${ARTICLE_CLASSES}`} dangerouslySetInnerHTML={{ __html: fixHtml(desc) }} />
                    )}
                  </section>
                );
              })}
            </div>

            {/* Neeche CTA */}
            <div className="relative mt-14 overflow-hidden rounded-2xl bg-linear-to-r from-red-700 to-red-900 px-6 py-10 text-white sm:px-10">
              <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
              <h2 className="relative text-2xl font-bold sm:text-3xl">Have a project in mind?</h2>
              <p className="relative mt-3 max-w-2xl text-sm leading-7 text-red-50 sm:text-base">
                Talk to the DevApp Grid team and get a clear scope, timeline, and budget range for your idea.
              </p>
              <div className="relative mt-6 flex flex-wrap gap-3">
                <Link href="/contact-us" className="group inline-flex items-center gap-2 bg-white px-6 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-50">
                  Contact Us
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link href="/portfolio" className="group inline-flex items-center gap-2 border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                  See Our Work
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <Link href="/blog" className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold text-red-700 hover:text-red-600">
              <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
              Back to Blog
            </Link>
          </article>

          {/* ================= SIDEBAR ================= */}
          <aside className="min-w-0 lg:col-span-4">
            <div className="space-y-8 lg:sticky lg:top-28">
              {related.length > 0 && (
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                  <h2 className="mb-6 flex items-center gap-3 text-xl font-bold text-gray-900">
                    <span className="h-6 w-1 rounded-full bg-red-600" />
                    Popular Posts
                  </h2>
                  <div className="space-y-5">
                    {related.map((post, index) => (
                      <Link
                        key={post.slug || index}
                        href={`/blog/${post.slug}`}
                        className="group flex gap-4 border-b border-gray-100 pb-5 last:border-b-0 last:pb-0"
                      >
                        {post.image && (
                          <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                            <img
                              src={post.image}
                              alt={post.title || "Blog post"}
                              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                            />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="line-clamp-2 text-sm font-semibold leading-6 text-gray-900 transition group-hover:text-red-700">
                            {post.title}
                          </p>
                          {post.date && <p className="mt-1 text-xs text-gray-500">{post.date}</p>}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="rounded-2xl border border-red-100 bg-red-50/60 p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-red-700">Consultation</p>
                <h3 className="mt-2 text-lg font-bold text-gray-900">Get a custom estimate for your app</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Share your idea and our team will reply within one business day.
                </p>
                <Link href="/contact-us" className="group mt-5 inline-flex w-full items-center justify-center gap-2 bg-red-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-600">
                  Request a Quote
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}