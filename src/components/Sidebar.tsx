"use client";

import { X } from "lucide-react";
import { GUIDE_MODULES, type SectionId } from "@/data/guideData";
import { ModuleIcon } from "./ModuleIcon";

interface SidebarProps {
  activeSection: SectionId;
  mobileOpen: boolean;
  onSelectSection: (id: SectionId) => void;
  onCloseMobile: () => void;
}

export function Sidebar({
  activeSection,
  mobileOpen,
  onSelectSection,
  onCloseMobile,
}: SidebarProps) {
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/30 backdrop-blur-[1px] lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[250px] flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 via-cyan-500 to-emerald-500 text-sm font-extrabold text-white shadow-xs">
              K
            </div>
            <div>
              <div className="text-sm font-bold tracking-tight text-slate-900 leading-tight">
                Kaizan
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                User Guide
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {GUIDE_MODULES.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-left text-sm transition-colors ${
                  isActive
                    ? "bg-blue-50 font-semibold text-blue-600"
                    : "font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <ModuleIcon
                  id={item.id}
                  className={`h-[18px] w-[18px] shrink-0 ${
                    isActive ? "text-blue-600" : "text-slate-400"
                  }`}
                />
                <span>{item.navLabel}</span>
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
