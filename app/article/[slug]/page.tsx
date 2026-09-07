import Link from "next/link";
import { notFound } from "next/navigation";

import {
  articles,
  categories,
  getArticle,
  getAuthor,
} from "../../../lib/articles";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://pressio-news.example.com";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

/* =====================================================
   STATIC PARAMS
===================================================== */

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

/* =====================================================
   METADATA
===================================================== */

export async function generateMetadata({
  params,
}: Props) {
  const { slug } = await params;

  const article = getArticle(slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  const url = `${SITE_URL}/article/${article.slug}`;

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: url,
    },
    keywords: [
      article.category,
      article.author,
      "news",
      "latest news",
      article.title,
    ],
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description: article.excerpt,
      siteName: "Pressio",
      publishedTime: article.isoDate,
      authors: [article.author],
      section: article.category,
      images: [
        {
          url: article.image,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.image],
    },
  };
}

/* =====================================================
   HELPERS
===================================================== */

function makeSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replaceAll(" ", "-");
}

/* =====================================================
   ARTICLE PAGE
===================================================== */

export default async function ArticlePage({
  params,
}: Props) {
  const { slug } = await params;

  const article = getArticle(slug);

  if (!article) {
    notFound();
  }

  /* AUTHOR */

  const author = getAuthor(article.authorSlug);

  /* CATEGORY */

  const categorySlug = makeSlug(
    article.category
  );

  /* RELATED ARTICLES */

  const relatedArticles = articles
    .filter(
      (item) =>
        item.category === article.category &&
        item.slug !== article.slug
    )
    .slice(0, 3);

  /* JSON-LD STRUCTURED DATA (NewsArticle) */

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    image: [article.image],
    datePublished: article.isoDate ?? article.date,
    dateModified: article.isoDate ?? article.date,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Pressio",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/favicon.ico`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/article/${article.slug}`,
    },
    articleSection: article.category,
    ...(article.sourceUrl
      ? { isBasedOn: article.sourceUrl }
      : {}),
  };

  return (
    <main className="site detailSite">

      {/* SEO: structured data for this article */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      

      <div className="headerLine" />

      {/* =====================================================
          ARTICLE
      ===================================================== */}

      <article className="detailArticle">

        {/* BREADCRUMB */}

        <div className="articleBreadcrumb">

          <Link href="/">
            Home
          </Link>

          <span>/</span>

          <Link
            href={`/category/${categorySlug}`}
          >
            {article.category}
          </Link>

        </div>

        {/* CATEGORY */}

        <Link
          href={`/category/${categorySlug}`}
          className="detailCategory"
        >
          {article.category}
        </Link>

        {/* TITLE */}

        <h1 className="detailTitle">
          {article.title}
        </h1>

        {/* EXCERPT */}

        <p className="detailExcerpt">
          {article.excerpt}
        </p>

        {/* =====================================================
            AUTHOR + DATE
        ===================================================== */}

        <div className="articleAuthorMeta">

          {author && (
            <Link
              href={`/author/${author.slug}`}
              className="articleAuthor"
            >

              <img
                src={author.image}
                alt={author.name}
                className="articleAuthorImage"
              />

              <div className="articleAuthorInfo">

                <span>
                  Written by
                </span>

                <strong>
                  {author.name}
                </strong>

                <small>
                  {author.role}
                </small>

              </div>

            </Link>
          )}

          <div className="articleDate">

            <span>
              Published
            </span>

            <strong>
              {article.date}
            </strong>

          </div>

        </div>

        {/* =====================================================
            FEATURED IMAGE
        ===================================================== */}

        <div className="detailImage">

          <img
            src={article.image}
            alt={article.title}
            fetchPriority="high"
            decoding="async"
          />

        </div>

        <div className="imageCaption">
          {article.category} • Pressio
        </div>

        {/* =====================================================
            ARTICLE CONTENT
        ===================================================== */}

        <div className="articleLayout">

          {/* SHARE */}

          <aside className="articleShare">

            <span>
              SHARE
            </span>

            <a
              href="#"
              aria-label="Share on Facebook"
            >
              f
            </a>

            <a
              href="#"
              aria-label="Share on X"
            >
              𝕏
            </a>

            <a
              href="#"
              aria-label="Share on LinkedIn"
            >
              in
            </a>

          </aside>

          {/* BODY */}

          <div className="detailBody">

            <p className="detailIntro">
              {article.excerpt}
            </p>

            {article.content.map(
              (paragraph, index) => (
                <p
                  key={`${article.slug}-${index}`}
                >
                  {paragraph}
                </p>
              )
            )}

            {article.sourceName && article.sourceUrl && (
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="readSource"
              >
                Read full coverage at {article.sourceName}
                <span>↗</span>
              </a>
            )}

          </div>

        </div>

        {/* =====================================================
            AUTHOR CARD
        ===================================================== */}

        {author && (
          <section className="articleAuthorCard">

            <div className="authorCardImage">

              <img
                src={author.image}
                alt={author.name}
              loading="lazy"
              decoding="async"
              />

            </div>

            <div className="authorCardContent">

              <span className="authorCardLabel">
                ABOUT THE AUTHOR
              </span>

              <Link
                href={`/author/${author.slug}`}
                className="authorNameLink"
              >
                <h2>
                  {author.name}
                </h2>
              </Link>

              <h4>
                {author.role}
              </h4>

              <p>
                {author.bio}
              </p>

              {/* SOCIAL LINKS */}

              <div className="authorSocial">

                {author.social?.facebook && (
                  <a
                    href={author.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Facebook
                  </a>
                )}

                {author.social?.twitter && (
                  <a
                    href={author.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    X
                  </a>
                )}

                {author.social?.instagram && (
                  <a
                    href={author.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram
                  </a>
                )}

              </div>

              {/* VIEW AUTHOR */}

              <Link
                href={`/author/${author.slug}`}
                className="viewAuthor"
              >
                View all stories by {author.name}
                <span>→</span>
              </Link>

            </div>

          </section>
        )}

        {/* =====================================================
            RELATED STORIES
        ===================================================== */}

        {relatedArticles.length > 0 && (
          <section className="relatedArticles">

            <div className="relatedHeading">

              <span />

              <h2>
                Related Stories
              </h2>

            </div>

            <div className="relatedGrid">

              {relatedArticles.map(
                (related) => (

                  <Link
                    href={`/article/${related.slug}`}
                    className="relatedCard"
                    key={related.slug}
                  >

                    <div className="relatedImage">

                      <img
                        src={related.image}
                        alt={related.title}
                      loading="lazy"
                      decoding="async"
                      />

                      <span>
                        {related.category}
                      </span>

                    </div>

                    <div className="relatedContent">

                      <h3>
                        {related.title}
                      </h3>

                      <div className="relatedMeta">
                        <span>
                          {related.author}
                        </span>

                        <span>
                          {related.date}
                        </span>
                      </div>

                    </div>

                  </Link>

                )
              )}

            </div>

          </section>
        )}

        {/* BACK HOME */}

        <div className="backHome">

          <Link href="/">
            ← Back to Home
          </Link>

        </div>

      </article>

      

    </main>
  );
}