"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Article = {
  slug: string;
  title: string;
  category: string;
  image: string;
};

type Props = {
  articles: Article[];
};

export default function NewsCarousel({
  articles,
}: Props) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (articles.length <= 1) return;

    const timer = setInterval(() => {
      setCurrent((prev) =>
        prev === articles.length - 1
          ? 0
          : prev + 1
      );
    }, 4000);

    return () => clearInterval(timer);
  }, [articles.length]);

  if (!articles.length) {
    return null;
  }

  const article = articles[current];

  return (
    <section className="newsCarousel">

      <div className="carouselImage">

        <img
          src={article.image}
          alt={article.title}
        />

        <div className="carouselOverlay" />

      </div>

      <div className="carouselContent">

        <span>
          {article.category}
        </span>

        <h2>
          {article.title}
        </h2>

        <Link
          href={`/article/${article.slug}`}
        >
          Read Story →
        </Link>

      </div>


      <button
        className="carouselPrev"
        onClick={() =>
          setCurrent(
            current === 0
              ? articles.length - 1
              : current - 1
          )
        }
        aria-label="Previous story"
      >
        ←
      </button>


      <button
        className="carouselNext"
        onClick={() =>
          setCurrent(
            current === articles.length - 1
              ? 0
              : current + 1
          )
        }
        aria-label="Next story"
      >
        →
      </button>


      <div className="carouselDots">

        {articles.map((item, index) => (

          <button
            key={item.slug}
            className={
              index === current
                ? "active"
                : ""
            }
            onClick={() =>
              setCurrent(index)
            }
            aria-label={`Go to story ${index + 1}`}
          />

        ))}

      </div>

    </section>
  );
}