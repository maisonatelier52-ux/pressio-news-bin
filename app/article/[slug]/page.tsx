import Link from "next/link";
import { notFound } from "next/navigation";

import {
  articles,
  getArticle,
} from "../../../lib/articles";

import {
  authors,
  getAuthor,
} from "../../../lib/authors";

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
      title: "Article Not Found | Pressio",
    };
  }

  return {
    title: `${article.title} | Pressio`,
    description: article.excerpt,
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

  return (
    <main className="site detailSite">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="header">

        {/* LOGO */}

        <Link
          href="/"
          className="logo"
          aria-label="Pressio home"
        >
          <span className="logoMark">
            P
          </span>

          <span className="logoText">
            RESSIO
          </span>
        </Link>

        {/* NAVIGATION */}

        <nav
          className="nav"
          aria-label="Primary navigation"
        >
          <Link href="/category/business">
            Business
          </Link>

          <Link href="/category/politics">
            Politics
          </Link>

          <Link href="/category/fashion">
            Fashion
          </Link>

          <Link href="/category/tech">
            Tech
          </Link>

          <Link href="/category/science">
            Science
          </Link>

          <Link href="/category/blog">
            Blog
          </Link>
        </nav>

        {/* SOCIALS */}

        <div
          className="socials"
          aria-label="Social links"
        >
          <a
            href="#"
            aria-label="Facebook"
          >
            f
          </a>

          <a
            href="#"
            aria-label="X"
          >
            𝕏
          </a>

          <a
            href="#"
            aria-label="Medium"
          >
            Me
          </a>
        </div>

      </header>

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

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="footer">

        <div className="footerAbout">

          <Link
            href="/"
            className="footerLogo"
          >
            <span>P</span>
            RESSIO
          </Link>

          <p>
            Independent stories, ideas and
            perspectives from Pressio.
          </p>

        </div>

        <div className="footerCompany">

          <h3>
            Company
          </h3>

          <Link href="/contact">
            Contact
          </Link>

          <Link href="/privacy-policy">
            Privacy Policy
          </Link>

          <Link href="/advertise">
            Advertise
          </Link>

          <Link href="/subscribe">
            Subscribe
          </Link>

        </div>

        <div className="footerSocial">

          <h3>
            Follow Socials
          </h3>

          <div className="footerSocialIcons">

            <a href="#">
              f
            </a>

            <a href="#">
              𝕏
            </a>

            <a href="#">
              Me
            </a>

          </div>

          <p>
            Stay connected with the latest
            news and updates.
          </p>

        </div>

      </footer>

    </main>
  );
}