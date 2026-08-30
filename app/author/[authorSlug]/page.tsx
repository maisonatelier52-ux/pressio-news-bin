import Link from "next/link";
import { notFound } from "next/navigation";
import {
  articles,
  authors,
  getAuthor,
} from "../../../lib/articles";

type Props = {
  params: Promise<{
    authorSlug: string;
  }>;
};

export function generateStaticParams() {
  return authors.map((author) => ({
    authorSlug: author.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { authorSlug } = await params;

  const author = getAuthor(authorSlug);

  if (!author) {
    return {
      title: "Author Not Found | PRESSIO",
    };
  }

  return {
    title: `${author.name} | PRESSIO`,
    description: author.bio,
  };
}

export default async function AuthorPage({
  params,
}: Props) {
  const { authorSlug } = await params;

  const author = getAuthor(authorSlug);

  if (!author) {
    notFound();
  }

  const authorArticles = articles.filter(
    (article) => article.authorSlug === author.slug
  );

  return (
    <main className="site authorSite">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="header">

        <button
          className="mobileMenu"
          aria-label="Open menu"
        >
          ☰
        </button>

        <Link
          href="/"
          className="logo"
          aria-label="PRESSIO Home"
        >
          <span className="logoMark">P</span>
          <span className="logoText">RESSIO</span>
        </Link>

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

        <div className="socials">
          <a href="#" aria-label="Facebook">
            f
          </a>

          <a href="#" aria-label="X">
            𝕏
          </a>

          <a href="#" aria-label="Medium">
            Me
          </a>
        </div>

      </header>

      <div className="headerLine" />

      {/* =====================================================
          AUTHOR HERO
      ===================================================== */}

      <section className="authorHero">

        <div className="authorHeroImage">

          <img
            src={author.image}
            alt={author.name}
          />

        </div>

        <div className="authorHeroContent">

          <span className="authorEyebrow">
            AUTHOR
          </span>

          <h1>
            {author.name}
          </h1>

          <h3>
            {author.role}
          </h3>

          <p>
            {author.bio}
          </p>

          <div className="authorStats">

            <div>
              <strong>
                {authorArticles.length}
              </strong>

              <span>
                Articles
              </span>
            </div>

            <div>
              <strong>
                PRESSIO
              </strong>

              <span>
                Newsroom
              </span>
            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          AUTHOR ARTICLES
      ===================================================== */}

      <section className="authorArticles">

        <div className="authorSectionHeading">

          <div>
            <span className="newsDot" />

            <h2>
              Stories by {author.name}
            </h2>
          </div>

          <Link
            href="/"
            className="authorBack"
          >
            Back to Home →
          </Link>

        </div>

        {authorArticles.length === 0 ? (

          <div className="authorEmpty">
            <h2>
              No articles found
            </h2>

            <p>
              This author hasn't published any
              stories yet.
            </p>
          </div>

        ) : (

          <div className="authorArticleGrid">

            {authorArticles.map((article) => (

              <Link
                href={`/article/${article.slug}`}
                className="authorArticleCard"
                key={article.slug}
              >

                <div className="authorArticleImage">

                  <img
                    src={article.image}
                    alt={article.title}
                  />

                  <span>
                    {article.category}
                  </span>

                </div>

                <div className="authorArticleContent">

                  <h3>
                    {article.title}
                  </h3>

                  <p>
                    {article.excerpt}
                  </p>

                  <div className="authorArticleMeta">

                    <span>
                      {article.date}
                    </span>

                    <span>
                      Read Story →
                    </span>

                  </div>

                </div>

              </Link>

            ))}

          </div>

        )}

      </section>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="footer">

        <div className="footerAbout">

          <Link
            href="/"
            className="footerLogo"
          >
            <span>P</span>RESSIO
          </Link>

          <p>
            Independent stories, ideas and
            perspectives from the PRESSIO newsroom.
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

            <a href="#">
              ▶
            </a>

          </div>

          <p>
            Stay connected with the latest
            stories and updates.
          </p>

        </div>

      </footer>

    </main>
  );
}