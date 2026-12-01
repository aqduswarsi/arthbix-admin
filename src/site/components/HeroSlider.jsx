import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getActiveSliders } from "../../shared/services/siteService";

const gradient =
  "linear-gradient(135deg, var(--color-brand-700), var(--color-brand-500))";

export default function HeroSlider() {
  const [slides, setSlides] = useState([]);
  const [index, setIndex] = useState(0);
  const [hasLoadError, setHasLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getActiveSliders().then((data) => {
      if (!cancelled) setSlides(data);
    }).catch(() => {
      if (!cancelled) setHasLoadError(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      5000,
    );
    return () => clearInterval(timer);
  }, [slides.length, index]);

  const go = (step) =>
    setIndex((i) => (i + step + slides.length) % slides.length);

  if (slides.length === 0) {
    return (
      <section
        className="flex h-[420px] items-center justify-center px-4 text-center text-white md:h-[520px]"
        style={{ backgroundImage: gradient }}
        aria-live="polite"
      >
        <p>
          {hasLoadError
            ? "Homepage slides could not be loaded. Please try again later."
            : "No active homepage slides are available."}
        </p>
      </section>
    );
  }

  return (
    <section className="relative h-[420px] overflow-hidden md:h-[520px]">
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === index ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          style={{
            backgroundImage: slide.image
              ? `linear-gradient(rgba(15,23,42,0.55), rgba(15,23,42,0.55)), url(${slide.image})`
              : gradient,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="mx-auto flex h-full max-w-6xl items-center px-4 sm:px-6">
            <div className="max-w-xl text-white">
              <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                {slide.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-white/85 md:text-lg">
                {slide.subtitle}
              </p>
              <Link
                to={slide.ctaLink}
                className="mt-8 inline-block rounded-lg bg-white px-6 py-3 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50"
              >
                {slide.ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      ))}

      {slides.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => go(-1)}
            className="absolute left-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/20 p-2 text-white transition-colors hover:bg-white/30 sm:block"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => go(1)}
            className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/20 p-2 text-white transition-colors hover:bg-white/30 sm:block"
          >
            <ChevronRight size={22} />
          </button>

          <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-6 bg-white" : "w-2 bg-white/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
