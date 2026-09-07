import Link from "next/link";
import { notFound } from "next/navigation";
import {
  articles,
  authors,
  categories,
  getAuthor,
} from "../../../lib/articles";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://pressio-news.example.com";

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
      title: "Author Not Found",
    };
  }

  const url = `${SITE_URL}/author/${author.slug}`;

  return {
    title: author.name,
    description: author.bio,
    alternates: { canonical: url },
    openGraph: {
      type: "profile",
      url,
      title: author.name,
      description: author.bio,
      images: [{ url: author.image, width: 600, height: 600, alt: author.name }],
    },
    twitter: {
      card: "summary",
      title: author.name,
      description: author.bio,
    },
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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: author.name,
      description: author.bio,
      image: author.image,
      jobTitle: author.role,
      url: `${SITE_URL}/author/${author.slug}`,
    },
  };

  return (
    <main className="site authorSite">

      {/* SEO: structured data for this author profile */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      

      <div className="headerLine" />

      {/* =====================================================
          AUTHOR HERO
      ===================================================== */}

      <section className="authorHero">

        <div className="authorHeroImage">

          <img
            src={author.image}
            alt={author.name}
          loading="lazy"
          decoding="async"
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
                  loading="lazy"
                  decoding="async"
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

      

    </main>
  );
}