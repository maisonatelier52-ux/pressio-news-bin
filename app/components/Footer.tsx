import Link from "next/link";

export default function Footer() {
  return (
    <footer className="pressioFooter">

      {/* NEWSLETTER */}
      <div className="pressioFooterSubscribe">

        <div>
          <span className="pressioFooterLabel">
            STAY INFORMED
          </span>

          <h2>
            Get the latest stories in your inbox.
          </h2>

          <p>
            Subscribe to the PRESSIO newsletter for breaking news,
            important updates and the stories shaping the world.
          </p>
        </div>

        <form className="pressioSubscribeForm">
          <input
            type="email"
            placeholder="Enter your email address"
            aria-label="Email address"
          />

          <button type="submit">
            Subscribe
          </button>
        </form>

      </div>


      {/* FOOTER CONTENT */}
      <div className="pressioFooterMain">

        {/* ABOUT */}
        <div className="pressioFooterAbout">

          <Link href="/" className="pressioFooterLogo">
            <span>P</span>RESSIO
          </Link>

          <p>
            PRESSIO is a modern digital news platform delivering timely
            and engaging stories from around the world. We cover breaking
            news, business, politics, technology, science, entertainment,
            sports and culture to keep our readers informed about the
            stories shaping the world.
          </p>

        </div>


        {/* NEWS */}
        <div className="pressioFooterLinks">

          <h3>News</h3>

          <Link href="/category/latest-news">
            Latest News
          </Link>

          <Link href="/category/politics">
            Politics
          </Link>

          <Link href="/category/business">
            Business
          </Link>

          <Link href="/category/technology">
            Technology
          </Link>

          <Link href="/category/science">
            Science
          </Link>

        </div>


        {/* EXPLORE */}
        <div className="pressioFooterLinks">

          <h3>Explore</h3>

          <Link href="/category/entertainment">
            Entertainment
          </Link>

          <Link href="/category/sports">
            Sports
          </Link>

          <Link href="/category/culture">
            Culture
          </Link>

          <Link href="/reviews">
            Reviews
          </Link>

          <Link href="/authors">
            Authors
          </Link>

        </div>


        {/* COMPANY */}
        <div className="pressioFooterLinks">

          <h3>Company</h3>

          <Link href="/contact">
            Contact
          </Link>

          <Link href="/privacy-policy">
            Privacy Policy
          </Link>

          <Link href="/terms">
            Terms & Conditions
          </Link>

          <Link href="/advertise">
            Advertise
          </Link>

          <Link href="/subscribe">
            Subscribe
          </Link>

        </div>

      </div>


      {/* FOOTER BOTTOM */}
      <div className="pressioFooterBottom">

        <span>
          © {new Date().getFullYear()} PRESSIO. All rights reserved.
        </span>

        <div className="pressioFooterSocial">

          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            f
          </a>

          <a
            href="https://x.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
          >
            𝕏
          </a>

          <a
            href="https://medium.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            me
          </a>

          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
          >
            ▶
          </a>

        </div>

      </div>

    </footer>
  );
}