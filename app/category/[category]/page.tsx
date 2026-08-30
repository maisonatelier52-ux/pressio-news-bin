import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, categories } from "../../../lib/articles";

type Props = {
  params: Promise<{
    category: string;
  }>;
};

export function generateStaticParams() {
  return categories.map((category) => ({
    category: category.toLowerCase().replaceAll(" ", "-"),
  }));
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;

  const categoryName = categories.find(
    (item) =>
      item.toLowerCase().replaceAll(" ", "-") === category
  );

  if (!categoryName) {
    notFound();
  }

  /*
   * First try to find articles belonging to this category.
   */
  const matchedArticles = articles.filter(
    (article) =>
      article.category.toLowerCase().replaceAll(" ", "-") ===
      category
  );

  /*
   * If there are no articles in that category,
   * use the available articles as fallback.
   * This prevents "No articles found" from appearing.
   */
  const categoryArticles =
    matchedArticles.length > 0
      ? matchedArticles
      : articles;

  const featuredArticle = categoryArticles[0];

  const gridArticles = categoryArticles.slice(1);

  const trendingArticles = articles.slice(0, 5);

  return (
    <main className="site">

      {/* ==================================================
          HEADER
      ================================================== */}

      <header className="header">

        <Link
          href="/"
          className="logo"
          aria-label="PRESSIO Home"
        >
          <span
            className="logoMark"
            style={{ color: "red" }}
          >
            P
          </span>

          <span className="logoText">
            RESSIO
          </span>
        </Link>


        <nav
          className="nav"
          aria-label="Primary navigation"
        >

          {categories.map((item) => (
            <Link
              key={item}
              href={`/category/${item
                .toLowerCase()
                .replaceAll(" ", "-")}`}
              className={
                item === categoryName
                  ? "active"
                  : ""
              }
            >
              {item}
            </Link>
          ))}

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


      {/* ==================================================
          CATEGORY HERO
      ================================================== */}

      <section className="categoryTop">

        <div className="categoryBreadcrumb">

          <Link href="/">
            Home
          </Link>

          <span>→</span>

          <span>
            {categoryName}
          </span>

        </div>


        <div className="categoryHeading">

          <div className="categoryHeadingLabel">

            <span />

            <span>
              {categoryName} News
            </span>

          </div>


          <h1>
            {categoryName}
          </h1>


          <p>
            Lorem ipsum dolor sit amet,
            consectetur adipiscing elit.
            Donec vitae libero vel ipsum
            consequat tincidunt. Integer at
            neque sed libero malesuada
            tincidunt.
          </p>

        </div>

      </section>


      {/* ==================================================
          FEATURED STORY
      ================================================== */}

      {featuredArticle && (

        <section className="categoryFeatured">

          <Link
            href={`/article/${featuredArticle.slug}`}
            className="categoryFeaturedImage"
          >

            <img
              src={featuredArticle.image}
              alt={featuredArticle.title}
            />

            <span className="featuredOverlayTag">
              {categoryName}
            </span>

          </Link>


          <div className="categoryFeaturedContent">

            <span className="storyType">
              ● FEATURED STORY
            </span>


            <Link
              href={`/article/${featuredArticle.slug}`}
            >

              <h2>
                {featuredArticle.title}
              </h2>

            </Link>


            <p>
              Lorem ipsum dolor sit amet,
              consectetur adipiscing elit.
              Donec vitae libero vel ipsum
              consequat tincidunt. Integer at
              neque sed libero malesuada
              tincidunt.
            </p>


            <div className="meta">

              <span>
                By{" "}
                <b>
                  {featuredArticle.author}
                </b>
              </span>

              <i />

              <span>
                {featuredArticle.date}
              </span>

            </div>


            <Link
              href={`/article/${featuredArticle.slug}`}
              className="categoryReadMore"
            >
              Read Full Story
              <span>↗</span>
            </Link>

          </div>

        </section>

      )}


      {/* ==================================================
          MAIN CONTENT
      ================================================== */}

      <section className="categoryContent">


        {/* ==================================================
            LEFT - LATEST STORIES
        ================================================== */}

        <div className="categoryStories">

          <div className="categorySectionTitle">

            <span />

            <h2>
              Latest Stories
            </h2>

          </div>


          <div className="categoryStoryGrid">

            {gridArticles.map((article) => (

              <Link
                href={`/article/${article.slug}`}
                className="standardNewsCard"
                key={article.slug}
              >

                <div className="standardNewsImage">

                  <img
                    src={article.image}
                    alt={article.title}
                  />

                  <span>
                    {article.category}
                  </span>

                </div>


                <div className="standardNewsContent">

                  <h3>
                    {article.title}
                  </h3>


                  <p>
                    Lorem ipsum dolor sit amet,
                    consectetur adipiscing elit.
                    Donec vitae libero vel ipsum
                    consequat tincidunt.
                  </p>


                  <div className="meta">

                    <span>
                      By{" "}
                      <b>
                        {article.author}
                      </b>
                    </span>

                    <i />

                    <span>
                      {article.date}
                    </span>

                  </div>

                </div>

              </Link>

            ))}

          </div>

        </div>


        {/* ==================================================
            RIGHT SIDEBAR
        ================================================== */}

        <aside className="categorySidebar">


          {/* TRENDING */}

          <div className="sidebarHeading">

            <span />

            <h2>
              Trending
            </h2>

          </div>


          <div className="trendingStories">

            {trendingArticles.map(
              (article, index) => (

                <Link
                  href={`/article/${article.slug}`}
                  className="trendingItem"
                  key={`trend-${article.slug}`}
                >

                  <span className="trendingNumber">
                    {String(index + 1).padStart(
                      2,
                      "0"
                    )}
                  </span>


                  <div>

                    <h3>
                      {article.title}
                    </h3>

                    <small>
                      {article.date}
                    </small>

                  </div>

                </Link>

              )
            )}

          </div>


          {/* ADVERTISEMENT */}

          <div className="categoryAdvertisement">

            <span>
              Advertisement
            </span>

          </div>


          {/* NEWSLETTER */}

          <div className="categoryNewsletter">

            <span className="newsletterSmall">
              NEWSLETTER
            </span>

            <h2>
              Stay Updated.
            </h2>

            <p>
              Lorem ipsum dolor sit amet,
              consectetur adipiscing elit.
            </p>

            <input
              type="email"
              placeholder="Your email address"
            />

            <button>
              Subscribe →
            </button>

          </div>

        </aside>

      </section>


      {/* ==================================================
          FOOTER
      ================================================== */}

      <footer className="footer">

        <div className="footerAbout">

          <Link
            href="/"
            className="footerLogo"
          >
            <span style={{ color: "red" }}>
              P
            </span>
            RESSIO
          </Link>

          <p>
            Lorem ipsum dolor sit amet,
            consectetur adipiscing elit.
            Donec vitae libero vel ipsum
            consequat tincidunt.
            Integer at neque sed libero
            malesuada tincidunt.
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
            Lorem ipsum dolor sit amet,
            consectetur adipiscing elit.
            Stay connected with the latest
            news and updates.
          </p>

        </div>

      </footer>

    </main>
  );
}