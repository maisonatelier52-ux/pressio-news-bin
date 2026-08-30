import Link from "next/link";
import { articles } from "../lib/articles";
import MenuButton from "./components/MenuButton";
import NewsCarousel from "./components/NewsCarousel";

const heroArticle = articles[0];

const editorArticles = articles.slice(1, 4);
const latestArticles = articles.slice(4, 10);
const popularArticles = articles.slice(0, 7);

const categoryNames = [
  "Business",
  "Politics",
  "Fashion",
  "Tech",
  "Science",
  "Blog",
];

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

export default function Home() {
  return (
    <main className="site">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="header">

        {/* MOBILE MENU */}
        <MenuButton />

        {/* LOGO */}
        <Link
          href="/"
          className="logo"
          aria-label="Pressio home"
        >
          <span className="logoMark">P</span>
          <span className="logoText">RESSIO</span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          className="nav"
          aria-label="Primary navigation"
        >
          {categoryNames.map((category) => (
            <Link
              key={category}
              href={`/category/${makeSlug(category)}`}
            >
              {category}
            </Link>
          ))}
        </nav>

        {/* SOCIAL */}
        <div
          className="socials"
          aria-label="Social links"
        >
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
          NEWS CAROUSEL
      ===================================================== */}

      <section className="carouselSection">
        <NewsCarousel
          articles={articles.slice(0, 8)}
        />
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
                />

              </Link>

            ))}

          </div>

        </aside>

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

      {categoryNames.map((category) => {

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
            href="#"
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
            href="#"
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
            href="#"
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
            href="#"
            className="socialBox youtube"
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


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="footer">

        {/* ABOUT */}

        <div className="footerAbout">

          <Link
            href="/"
            className="footerLogo"
          >

            <span>
              P
            </span>
            RESSIO

          </Link>

          <p>
            {lorem}
          </p>

        </div>


        {/* COMPANY */}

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


        {/* SOCIAL */}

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
            {lorem}
          </p>

        </div>

      </footer>

    </main>
  );
}