import { useState, useEffect, useCallback } from "react";
import { SongVersion } from "../types";
import { getSongVersions } from "../api/songs.api";

export const useSongVersions = (bandId: string | undefined, songId: string) => {
  const [versions, setVersions] = useState<SongVersion[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchVersions = useCallback(async () => {
    if (!bandId) return;
    try {
      setIsLoading(true);
      const data = await getSongVersions(bandId, songId);
      setVersions(data);
    } catch (error) {
      console.error("Failed to fetch versions", error);
    } finally {
      setIsLoading(false);
    }
  }, [bandId, songId]);

  useEffect(() => {
    fetchVersions();
  }, [fetchVersions]);

  return { versions, isLoading, refreshVersions: fetchVersions };
};
