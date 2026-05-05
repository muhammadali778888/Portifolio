import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export const Testimonials = () => {
  const { t } = useTranslation();
  const testimonials = t("testimonials.items", { returnObjects: true });

  const [activeIdx, setActiveIdx] = useState(0);

  const next = () =>
    setActiveIdx((prev) => (prev + 1) % testimonials.length);

  const previous = () =>
    setActiveIdx(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );

  const active = testimonials[activeIdx];

  return (
    <section id="testimonials" className="py-32 relative overflow-hidden">

      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-sm uppercase text-muted-foreground">
          {t("testimonials.badge")}
        </span>

        <h2 className="text-4xl md:text-5xl font-bold mt-4">
          {t("testimonials.title1")}{" "}
          <span className="font-serif italic text-white">
            {t("testimonials.title2")}
          </span>
        </h2>
      </div>

      <div className="max-w-4xl mx-auto glass p-10 rounded-3xl relative">

        <Quote className="absolute top-6 left-6 text-primary" />

        <blockquote className="text-xl md:text-2xl mb-8 pt-6">
          "{active.quote}"
        </blockquote>

        <div className="flex items-center gap-4">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100"
            className="w-14 h-14 rounded-full"
          />

          <div>
            <div className="font-semibold">{active.author}</div>
            <div className="text-sm text-muted-foreground">
              {active.role}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4 mt-10">
          <button onClick={previous} className="glass p-3 rounded-full">
            <ChevronLeft />
          </button>

          <div className="flex gap-2 items-center">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className={`h-2 rounded-full transition-all ${idx === activeIdx ? "w-8 bg-primary" : "w-2 bg-gray-500"
                  }`}
              />
            ))}
          </div>

          <button onClick={next} className="glass p-3 rounded-full">
            <ChevronRight />
          </button>
        </div>

      </div>
    </section>
  );
};