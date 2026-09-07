export default function SubscribePage() {
  return (
    <main className="contentPage">

      <div className="contentHeader">
        <span className="contentEyebrow">
          PRESSIO NEWSLETTER
        </span>

        <h1>Subscribe to PRESSIO</h1>

        <p>
          Get the latest headlines and important stories delivered
          straight to your inbox.
        </p>
      </div>

      <section className="subscribeBox">

        <h2>Stay Informed</h2>

        <p>
          Subscribe to receive updates covering world news,
          business, politics, technology, science, entertainment
          and more.
        </p>

        <form className="subscribeForm">

          <input
            type="email"
            placeholder="Enter your email address"
            required
          />

          <button type="submit">
            Subscribe →
          </button>

        </form>

        <small>
          You can unsubscribe from these communications at any time.
        </small>

      </section>

    </main>
  );
}