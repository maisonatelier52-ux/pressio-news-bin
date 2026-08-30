import Link from "next/link";
import { notFound } from "next/navigation";

import {
  authors,
  getAuthor,
} from "../../../lib/authors";

import { articles } from "../../../lib/articles";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return authors.map((author) => ({
    slug: author.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props) {
  const { slug } = await params;

  const author = getAuthor(slug);

  if (!author) {
    return {
      title: "Author Not Found",
    };
  }

  return {
    title: `${author.name} | Pressio`,
    description: author.bio,
  };
}

export default async function AuthorPage({
  params,
}: Props) {
  const { slug } = await params;

  const author = getAuthor(slug);

  if (!author) {
    notFound();
  }

  const authorArticles = articles.filter(
    (article) =>
      article.authorSlug === author.slug
  );

  return (
    <main className="site authorSite">

      {/* HEADER */}

      <header className="header">

        <Link
          href="/"
          className="logo"
        >
          <span className="logoMark">
            P
          </span>

          <span className="logoText">
            RESSIO
          </span>
        </Link>


        <nav className="nav">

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

      </header>


      <div className="headerLine" />


      {/* =================================================
          AUTHOR HERO
      ================================================= */}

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


          <div className="authorHeroSocial">

            {author.social?.facebook && (
              <a
                href={
                  author.social.facebook
                }
              >
                Facebook
              </a>
            )}

            {author.social?.twitter && (
              <a
                href={
                  author.social.twitter
                }
              >
                X
              </a>
            )}

            {author.social?.instagram && (
              <a
                href={
                  author.social.instagram
                }
              >
                Instagram
              </a>
            )}

          </div>

        </div>

      </section>


      {/* =================================================
          AUTHOR ARTICLES
      ================================================= */}

      <section className="authorArticles">

        <div className="authorArticlesHeading">

          <span />

          <h2>
            Stories by {author.name}
          </h2>

        </div>


        {authorArticles.length === 0 ? (

          <p className="noAuthorArticles">
            No articles found.
          </p>

        ) : (

          <div className="authorArticleGrid">

            {authorArticles.map(
              (article) => (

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

                  </div>


                  <div className="authorArticleContent">

                    <span>
                      {article.category}
                    </span>

                    <h3>
                      {article.title}
                    </h3>

                    <p>
                      {article.excerpt}
                    </p>

                    <small>
                      {article.date}
                    </small>

                  </div>

                </Link>

              )
            )}

          </div>

        )}

      </section>


      {/* FOOTER */}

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
            Lorem ipsum dolor sit amet,
            consectetur adipiscing elit.
            Stay connected with Pressio.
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
            Follow Pressio for the latest
            news and stories.
          </p>

        </div>

      </footer>

    </main>
  );
}