"use client";

import { AppActionButton } from "@/components/AppActionButton";
import { AppPage } from "@/components/layout/AppPage";
import { useBand } from "@/context/BandContext";
import React from "react";
import { useSongWorkspace } from "../hooks/useSongWorkspace";
import { SongComments } from "./workspace/SongComments";
import { SongHeaderMeta } from "./workspace/SongHeaderMeta";
import { SongHeaderTitle } from "./workspace/SongHeaderTitle";
import { SongVersions } from "./workspace/SongVersions";

interface SongWorkspaceProps {
  songId: string;
}

export const SongWorkspace: React.FC<SongWorkspaceProps> = ({ songId }) => {
  const { currentBand } = useBand();
  const { song, isLoading, deleteSongAction } = useSongWorkspace(
    currentBand?.id,
    songId
  );

  // Używamy AppPage do obsługi ładowania i struktury strony
  return (
    <AppPage
      title={
        song ? (
          <SongHeaderTitle song={song} onDelete={deleteSongAction} />
        ) : null
      }
      meta={song ? <SongHeaderMeta song={song} /> : null}
      backHref="/music"
      actions={<AppActionButton>Tekst utworu</AppActionButton>}
      isLoading={isLoading && !song} // Pełny loader tylko gdy nie mamy jeszcze danych utworu
    >
      {song && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
          <SongVersions song={song} />
          <SongComments songId={songId} />
        </div>
      )}
    </AppPage>
  );
};
