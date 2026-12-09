// app/blog/[slug]/page.tsx
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPostBySlug, getPostContent } from "@/lib/notion";
import { BlogPost } from "@/types/post";
import { renderNotionBlocks } from "@/components/renderNotionBlocks";
import { PageHero } from "@/components/PageHero";
import { Aurora, Badge } from "@/components/ui";
import { formatPostDate } from "../format";
import ReadingProgress from "./ReadingProgress";

/**
 * Route params arrive still percent-encoded (a ":" in a Notion slug comes in
 * as "%3A"), but the Notion query matches the raw slug, so decode first.
 */
function decodeSlug(slug: string): string {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post: BlogPost | null = await getPostBySlug(decodeSlug(slug));

  if (!post) return notFound();

  const blocks = await getPostContent(post.id);
  const meta = [formatPostDate(post.publishDate), post.author.filter(Boolean).join(", ")].filter(
    Boolean,
  );

  return (
    <main>
      <ReadingProgress />

      {/* Cover hero. */}
      <PageHero
        as="header"
        className="max-w-[68ch] pb-14 md:pb-20"
        background={
          <>
            <Image
              src={post.cover || "/default-cover.jpg"}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-canvas/70" />
            <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/70 to-canvas/30" />
            <Aurora />
          </>
        }
      >
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All posts
        </Link>
        <h1 className="text-balance text-[clamp(2.2rem,5.5vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink">
          {post.title}
        </h1>
        {meta.length > 0 && (
          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-ink-muted">
            {meta.join(" · ")}
          </p>
        )}
        {post.tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tags">
            {post.tags.map((tag) => (
              <li key={tag}>
                <Badge>{tag}</Badge>
              </li>
            ))}
          </ul>
        )}
      </PageHero>

      <article className="prose prose-lg mx-auto max-w-[68ch] px-6 pb-24 pt-4 md:pb-32">
        {post.description && <p className="lead">{post.description}</p>}
        {renderNotionBlocks(blocks)}
      </article>
    </main>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(decodeSlug(slug));

  if (!post) {
    return {
      title: "Post not found",
    };
  }

  return {
    title: post.title,
    description: post.description,
  };
}
