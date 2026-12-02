"use client";

import type { GuideModule } from "@/data/guideData";

interface GuideSectionViewProps {
  module: GuideModule;
  onZoomImage: (src: string, caption: string) => void;
}

export function GuideSectionView({ module, onZoomImage }: GuideSectionViewProps) {
  const hasTwoImages = module.images.length === 2;

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {module.title}
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
          {module.summary}
        </p>
      </div>

      {/* Images: side-by-side when 2 images, full width when 1 image */}
      <div
        className={
          hasTwoImages
            ? "grid grid-cols-1 gap-4 md:grid-cols-2"
            : "grid grid-cols-1"
        }
      >
        {module.images.map((img) => (
          <div
            key={img.src}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
          >
            <div className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700">
              {img.label}
            </div>
            <div className="bg-slate-100/80 p-3">
              <img
                src={img.src}
                alt={img.alt}
                onClick={() => onZoomImage(img.src, img.label)}
                className="w-full cursor-zoom-in rounded-lg border border-slate-300 object-contain shadow-xs transition-transform duration-150 hover:scale-[1.005]"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Explanation */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <h2 className="text-base font-semibold text-slate-900">Explanation</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {module.explanations.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-slate-200 bg-slate-50/70 p-4"
            >
              <h3 className="text-sm font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
