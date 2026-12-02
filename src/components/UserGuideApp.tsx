"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { GUIDE_MODULES, type SectionId } from "@/data/guideData";
import { Sidebar } from "./Sidebar";
import { GuideSectionView } from "./GuideSectionView";
import { Lightbox } from "./Lightbox";

export function UserGuideApp() {
  const [activeSection, setActiveSection] = useState<SectionId>("login");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [zoomState, setZoomState] = useState<{
    src: string | null;
    caption: string;
  }>({ src: null, caption: "" });

  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
  }, []);

  const handleSelectSection = (id: SectionId) => {
    setActiveSection(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeModule =
    GUIDE_MODULES.find((m) => m.id === activeSection) ?? GUIDE_MODULES[0];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        activeSection={activeSection}
        mobileOpen={mobileOpen}
        onSelectSection={handleSelectSection}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <main className="flex min-w-0 flex-1 flex-col lg:ml-[250px]">
        <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur-md lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="text-sm font-semibold text-slate-900">
            {activeModule.navLabel}
          </span>
        </div>

        <div className="mx-auto w-full max-w-6xl px-5 py-7 sm:px-8 sm:py-9">
          <GuideSectionView
            module={activeModule}
            onZoomImage={(src, caption) => setZoomState({ src, caption })}
          />
        </div>
      </main>

      <Lightbox
        src={zoomState.src}
        caption={zoomState.caption}
        onClose={() => setZoomState({ src: null, caption: "" })}
      />
    </div>
  );
}
