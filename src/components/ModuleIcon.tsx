import {
  Briefcase,
  Columns3,
  LayoutGrid,
  LogIn,
  Settings,
  Users,
} from "lucide-react";
import type { SectionId } from "@/data/guideData";

interface ModuleIconProps {
  id: SectionId;
  className?: string;
}

export function ModuleIcon({ id, className = "h-[18px] w-[18px]" }: ModuleIconProps) {
  switch (id) {
    case "login":
      return <LogIn className={className} />;
    case "dashboards":
      return <LayoutGrid className={className} />;
    case "candidates":
      return <Users className={className} />;
    case "jobs":
      return <Briefcase className={className} />;
    case "pipeline":
      return <Columns3 className={className} />;
    case "settings":
      return <Settings className={className} />;
  }
}
