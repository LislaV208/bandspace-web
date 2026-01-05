"use client";

import React from "react";
import { Edit2, Trash2 } from "lucide-react";
import { Song } from "../../types";
import { AppBadge } from "@/components/AppBadge";
import { AppActionButton } from "@/components/AppActionButton";

interface SongHeaderTitleProps {
  song: Song;
  onDelete: () => void;
}

const statusConfig: Record<string, { label: string; variant: "success" | "warning" | "neutral" }> = {
  READY: { label: "Gotowy", variant: "success" },
  IN_PROGRESS: { label: "W trakcie", variant: "warning" },
  SKETCH: { label: "Szkic", variant: "neutral" },
};

export const SongHeaderTitle: React.FC<SongHeaderTitleProps> = ({ song, onDelete }) => {
  const config = statusConfig[song.status] || { label: song.status, variant: "neutral" };

  return (
    <div className="flex items-center gap-4">
      {/* Tytuł - dziedziczy style 2xl font-bold z AppPage */}
      <span>{song.title}</span>
      
      {/* Badge w tej samej linii */}
      <AppBadge variant={config.variant as "success" | "warning" | "neutral"}>
        {config.label}
      </AppBadge>

      {/* Przyciski akcji - zawsze widoczne, wyrównane do środka */}
      <div className="flex items-center gap-1.5 ml-2">
         <AppActionButton 
           variant="outline"
           className="h-8 w-8 p-0 text-slate-400 hover:text-white border-slate-800 bg-slate-900/50"
           title="Edytuj utwór"
         >
           <Edit2 size={14} />
         </AppActionButton>
         <AppActionButton 
           variant="outline"
           onClick={onDelete} 
           className="h-8 w-8 p-0 text-slate-400 hover:text-red-400 border-slate-800 bg-slate-900/50"
           title="Usuń utwór"
         >
           <Trash2 size={14} />
         </AppActionButton>
      </div>
    </div>
  );
};
