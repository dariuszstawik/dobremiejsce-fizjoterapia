"use client";

import { useEffect, useRef, useState } from "react";
import BlogCard from "../blog-card";
import ButtonLink from "../ui/ButtonLink";

const STEP = 6;

// Siatka kart wpisów z przyciskiem „Pokaż więcej” (blog i aktualności).
// Kolejność wpisów – jak zwraca Contentful (bez zmian w pobieraniu danych).
export default function BlogList({ isNews, blogPosts = [], amount = STEP }) {
  const [visible, setVisible] = useState(amount);
  const listRef = useRef(null);
  const focusIndex = useRef(null);

  // Po „Pokaż więcej” fokus przechodzi na pierwszy nowy wpis (klawiatura / czytnik ekranu)
  useEffect(() => {
    if (focusIndex.current == null) return;
    const link = listRef.current?.children[focusIndex.current]?.querySelector("a");
    link?.focus();
    focusIndex.current = null;
  }, [visible]);

  const showMore = () => {
    focusIndex.current = visible;
    setVisible((v) => v + STEP);
  };

  return (
    <>
      <ul
        ref={listRef}
        className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-x-7 gap-y-8"
      >
        {blogPosts.slice(0, visible).map((item) => (
          <li key={item.sys?.id ?? item.fields.slug}>
            <BlogCard
              title={item.fields.title}
              lead={item.fields.lead}
              img={item.fields.image}
              href={`${isNews ? "/aktualnosci" : "/blog"}/${item.fields.slug}`}
            />
          </li>
        ))}
      </ul>

      {visible < blogPosts.length && (
        <div className="mt-12 flex flex-col items-center gap-3">
          <ButtonLink variant="secondary" onClick={showMore}>
            Pokaż więcej
          </ButtonLink>
          <p className="text-sm text-ink-muted" aria-live="polite">
            Wyświetlono {Math.min(visible, blogPosts.length)} z {blogPosts.length}
          </p>
        </div>
      )}
    </>
  );
}
