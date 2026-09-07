import Link from "next/link";
import type { Metadata } from "next";
import { articles, categories, getLatestNews } from "../lib/articles";
import MenuButton from "./components/MenuButton";
import NewsCarousel from "./components/NewsCarousel";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://pressio-news.example.com";

export const metadata: Metadata = {
  title: "Latest Breaking News, Business, Politics & Tech",
  description:
    "Live, continuously updated coverage of breaking news, business, politics, science and tech — sourced from AP, NBC, NPR and Bloomberg.",
  alternates: { canonical: "/" },
};

/* =====================================================
   LIVE "LATEST NEWS" WIRE ROUNDUP
   Real, sourced headlines (AP / NBC / NPR / Bloomberg / NASA) —
   see lib/articles.ts for full attribution on each item.
===================================================== */

const latestNews = getLatestNews();

const heroArticle = latestNews[0] ?? articles[0];
const editorArticles = latestNews.slice(1, 4);
const breakingTicker = latestNews.slice(0, 8);
const latestNewsGrid = latestNews.slice(0, 8);

const latestArticles = articles
  .filter((article) => article.category !== "Latest News")
  .slice(0, 6);

const popularArticles = articles.slice(0, 7);

const categoryNames = categories;
const sectionCategoryNames = categories.filter(
  (category) => category !== "Latest News"
);

const lorem =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae libero vel ipsum consequat tincidunt. Integer at neque sed libero malesuada tincidunt.";

function makeSlug(value: string) {
  return value.toLowerCase().replaceAll(" ", "-");
}

function Meta({
  article,
}: {
  article: {
    author: string;
    date: string;
  };
}) {
  return (
    <div className="meta">
      <span>
        By <b>{article.author}</b>
      </span>

      <i />

      <span>{article.date}</span>
    </div>
  );
}

function SectionHeading({
  title,
  light = false,
}: {
  title: string;
  light?: boolean;
}) {
  return (
    <div className={`newsSectionHeading ${light ? "light" : ""}`}>
      <span className="newsDot" />
      <h2>{title}</h2>
    </div>
  );
}

const latestNewsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: latestNewsGrid.map((article, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `${SITE_URL}/article/${article.slug}`,
    name: article.title,
  })),
};

export default function Home() {
  return (
    <main className="site">

      {/* SEO: structured data for the live Latest News roundup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(latestNewsJsonLd),
        }}
      />

      {/* =====================================================
          HEADER
      ===================================================== */}

     

      <div className="headerLine" />


      {/* =====================================================
          NEWS CAROUSEL
      ===================================================== */}

      <section className="carouselSection">
        <NewsCarousel
          articles={breakingTicker}
        />
      </section>


      {/* =====================================================
          BREAKING NEWS TICKER
      ===================================================== */}

      <section className="breakingBar" aria-label="Breaking news ticker">
        <span className="breakingLabel">
          <span className="liveDot" />
          Live
        </span>

        <div className="breakingTrack">
          <div className="breakingList">
            {[...breakingTicker, ...breakingTicker].map((article, index) => (
              <Link
                href={`/article/${article.slug}`}
                className="breakingItem"
                key={`${article.slug}-${index}`}
              >
                {article.title}
              </Link>
            ))}
          </div>
        </div>
      </section>


      {/* =====================================================
          HERO + EDITOR PICK
      ===================================================== */}

      <section className="homeHero">

        {/* MAIN HERO */}

        <Link
          href={`/article/${heroArticle.slug}`}
          className="heroMain"
        >

          <div className="heroImage">

            <img
              src={heroArticle.image}
              alt={heroArticle.title}
              fetchPriority="high"
              decoding="async"
            />

            <div className="heroOverlay" />

          </div>


          <div className="heroContent">

            <span className="heroCategory">
              {heroArticle.category}
            </span>

            <h1>
              {heroArticle.title}
            </h1>

            <p>
              {heroArticle.excerpt}
            </p>

            <Meta article={heroArticle} />

          </div>

        </Link>


        {/* EDITOR'S PICK */}

        <aside className="heroSide">

          <SectionHeading title="Editor's Pick" />

          <div className="editorList">

            {editorArticles.map((article, index) => (

              <Link
                href={`/article/${article.slug}`}
                className="editorCard"
                key={article.slug}
              >

                <span className="editorNumber">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="editorText">

                  <span className="smallCategory">
                    {article.category}
                  </span>

                  <h3>
                    {article.title}
                  </h3>

                  <Meta article={article} />

                </div>

                <img
                  src={article.image}
                  alt={article.title}
                loading="lazy"
                decoding="async"
                />

              </Link>

            ))}

          </div>

        </aside>

      </section>


      {/* =====================================================
          LATEST NEWS — live wire roundup (AP / NBC / NPR / Bloomberg / NASA)
      ===================================================== */}

      <section className="categoryNews latestNewsSection">

        <div className="sectionTop">

          <SectionHeading title="Latest News" />

          <Link
            href="/category/latest-news"
            className="viewAll"
          >
            View All →
          </Link>

        </div>

        <div className="categoryNewsGrid">

          {latestNewsGrid.map((article) => (

            <Link
              href={`/article/${article.slug}`}
              className="categoryNewsCard"
              key={`latest-news-${article.slug}`}
            >

              <div className="categoryNewsImage">

                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  decoding="async"
                />

              </div>


              <div className="categoryNewsContent">

                <span>
                  {article.category}
                  {article.sourceName && (
                    <em className="sourceTag">{article.sourceName}</em>
                  )}
                </span>

                <h3>
                  {article.title}
                </h3>

                <p>
                  {article.excerpt}
                </p>

                <Meta article={article} />

              </div>

            </Link>

          ))}

        </div>

      </section>


      {/* =====================================================
          LATEST STORIES
      ===================================================== */}

      <section className="latestStories">

        <div className="sectionTop">

          <SectionHeading title="Latest Stories" />

          <Link
            href="/category/tech"
            className="viewAll"
          >
            View All →
          </Link>

        </div>


        <div className="latestLayout">

          {/* LATEST GRID */}

          <div className="latestGrid">

            {latestArticles.map((article) => (

              <Link
                href={`/article/${article.slug}`}
                className="latestCard"
                key={`latest-${article.slug}`}
              >

                <div className="latestImage">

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


                <div className="latestCardContent">

                  <h3>
                    {article.title}
                  </h3>

                  <p>
                    {article.excerpt}
                  </p>

                  <Meta article={article} />

                </div>

              </Link>

            ))}

          </div>


          {/* MOST POPULAR */}

          <aside className="popularBox">

            <div className="popularHeader">

              <span />

              <h2>
                Most Popular
              </h2>

            </div>


            {popularArticles.map((article, index) => (

              <Link
                href={`/article/${article.slug}`}
                className="popularItem"
                key={`popular-${article.slug}`}
              >

                <strong>
                  {String(index + 1).padStart(2, "0")}
                </strong>

                <div>

                  <h3>
                    {article.title}
                  </h3>

                  <span>
                    {article.category}
                  </span>

                </div>

              </Link>

            ))}

          </aside>

        </div>

      </section>


      {/* =====================================================
          ADVERTISEMENT
      ===================================================== */}

      <div className="newsAdvertisement">

        <span>
          Advertisement
        </span>

        <p>
          Place your ad here
        </p>

      </div>


      {/* =====================================================
          CATEGORY NEWS
      ===================================================== */}

      {sectionCategoryNames.map((category) => {

        const categoryArticles = articles
          .filter(
            (article) =>
              article.category.toLowerCase() ===
              category.toLowerCase()
          )
          .slice(0, 3);

        if (categoryArticles.length === 0) {
          return null;
        }

        return (

          <section
            className="categoryNews"
            key={category}
          >

            <div className="sectionTop">

              <SectionHeading
                title={category}
              />

              <Link
                href={`/category/${makeSlug(category)}`}
                className="viewAll"
              >
                More {category} →
              </Link>

            </div>


            <div className="categoryNewsGrid">

              {categoryArticles.map((article) => (

                <Link
                  href={`/article/${article.slug}`}
                  className="categoryNewsCard"
                  key={article.slug}
                >

                  <div className="categoryNewsImage">

                    <img
                      src={article.image}
                      alt={article.title}
                    loading="lazy"
                    decoding="async"
                    />

                  </div>


                  <div className="categoryNewsContent">

                    <span>
                      {article.category}
                    </span>

                    <h3>
                      {article.title}
                    </h3>

                    <p>
                      {article.excerpt}
                    </p>

                    <Meta article={article} />

                  </div>

                </Link>

              ))}

            </div>

          </section>

        );
      })}


      {/* =====================================================
          FOLLOW US
      ===================================================== */}

      <section className="socialSection">

        <SectionHeading
          title="Follow Us"
          light
        />

        <div className="socialGrid">
<a
  href="https://www.facebook.com/"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Facebook"
  className="socialBox facebook"
>
  <strong>
    f
  </strong>

  <div>
    <b>
      Facebook
    </b>

    <small>
      Follow us
    </small>
  </div>
</a>


         <a
  href="https://x.com/"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="X / Twitter"
  className="socialBox twitter"
>
  <strong>
    𝕏
  </strong>

  <div>
    <b>
      X / Twitter
    </b>

    <small>
      Follow us
    </small>
  </div>
</a>


           <a
  href="https://medium.com/"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Medium"
  className="socialBox medium"
>
  <strong>
    Me
  </strong>

  <div>
    <b>
      Medium
    </b>

    <small>
      Read more
    </small>
  </div>
</a>


        <a
  href="https://www.youtube.com/"
  className="socialBox youtube"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="YouTube"
>
  <strong>
    ▶
  </strong>

  <div>
    <b>
      YouTube
    </b>

    <small>
      Subscribe
    </small>
  </div>
</a>

        </div>

      </section>


      
    </main>
  );
}