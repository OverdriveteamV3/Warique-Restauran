"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Product } from "@/types/catalog";
import { ProductCard } from "@/components/products/product-card";
import { cn } from "@/lib/utils";

const PER_SLIDE = 4;
const HOME_FAVORITES_MAX = 4;

function chunkProducts(products: Product[], size: number) {
  const chunks: Product[][] = [];
  for (let i = 0; i < products.length; i += size) {
    chunks.push(products.slice(i, i + size));
  }
  return chunks.length ? chunks : [[]];
}

export function HomeFavoritesCarousel({ products }: { products: Product[] }) {
  const slides = useMemo(
    () => chunkProducts(products.slice(0, HOME_FAVORITES_MAX), PER_SLIDE),
    [products],
  );
  const slideCount = slides.length;

  const [page, setPage] = useState(0);
  const [activeDot, setActiveDot] = useState(0);

  const goTo = useCallback((nextPage: number) => {
    const safe = ((nextPage % slideCount) + slideCount) % slideCount;
    setPage(safe);
    setActiveDot(safe);
  }, [slideCount]);

  useEffect(() => {
    setPage(0);
    setActiveDot(0);
  }, [products]);

  useEffect(() => {
    if (slideCount <= 1) return;
    const id = window.setInterval(() => {
      setPage((current) => {
        const next = (current + 1) % slideCount;
        setActiveDot(next);
        return next;
      });
    }, 7000);
    return () => window.clearInterval(id);
  }, [slideCount]);

  return (
    <div>
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${page * 100}%)` }}
        >
          {slides.map((slideProducts, slideIndex) => (
            <FavoritesSlide key={slideIndex} products={slideProducts} slideIndex={slideIndex} />
          ))}
        </div>
      </div>

      {slideCount > 1 && (
        <div className="mt-3 flex items-center justify-center gap-1.5" role="tablist" aria-label="Favorites carousel">
          {slides.map((_, dot) => {
            const isActive = activeDot === dot;
            return (
              <button
                key={dot}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show favorites slide ${dot + 1}`}
                onClick={() => goTo(dot)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  isActive ? "w-5 bg-primary" : "w-2 bg-border hover:bg-muted-foreground/40",
                )}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

function FavoritesSlide({ products, slideIndex }: { products: Product[]; slideIndex: number }) {
  return (
    <div className="grid min-w-full shrink-0 grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
      {products.map((product, index) => (
        <ProductCard
          key={`${slideIndex}-${product.id}`}
          product={product}
          elevated
          compact
          priority={slideIndex === 0 && index < 2}
        />
      ))}
    </div>
  );
}