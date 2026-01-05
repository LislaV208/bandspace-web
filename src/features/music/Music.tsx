"use client";

import React, { useState } from "react";
import { AppPage } from "@/components/layout/AppPage";
import { Music as MusicIcon, Plus } from "lucide-react";
import { useBand } from "@/context/BandContext";
import { useSongs } from "./hooks/useSongs";
import { SongList } from "./components/SongList";
import { AppActionButton } from "@/components/AppActionButton";
import { CreateSongDialog } from "./components/CreateSongDialog";
import { SongStatus } from "./types";
import { cn } from "@/lib/utils";

export const Music: React.FC = () => {
  const { currentBand } = useBand();
  const { songs, isLoading, error, addSong, removeSong } = useSongs(currentBand?.id);
  const [filter, setFilter] = useState<SongStatus | "ALL">("ALL");

  const handleCreateSong = async (data: { 
    title: string; 
    status: SongStatus; 
    bpm?: number; 
    key?: string 
  }) => {
    await addSong(data);
  };

  const filteredSongs = songs.filter(song => 
    filter === "ALL" ? true : song.status === filter
  );

  const actions = (
    <div className="flex items-center gap-4">
      {/* Filters */}
      <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
        {(["ALL", "IN_PROGRESS", "READY", "SKETCH"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-3 py-1.5 rounded-md text-xs font-medium transition-all",
              filter === f 
                ? "bg-slate-800 text-white shadow-sm" 
                : "text-slate-400 hover:text-slate-200"
            )}
          >
            {f === "ALL" ? "Wszystkie" : f === "IN_PROGRESS" ? "W trakcie" : f === "READY" ? "Gotowy" : "Szkic"}
          </button>
        ))}
      </div>

      <CreateSongDialog 
        trigger={
          <AppActionButton>
            <Plus size={18} />
            Nowy utwór
          </AppActionButton>
        }
        onSubmit={handleCreateSong}
      />
    </div>
  );

  return (
    <AppPage
      title="Muzyka"
      subtitle="Zarządzaj repertuarem i wersjami utworów."
      icon={<MusicIcon />}
      actions={actions}
      isLoading={isLoading}
      error={error}
    >
      <SongList songs={filteredSongs} />
    </AppPage>
  );
};
