import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { getSong } from "../api/songs.api";
import { useSongsContext } from "../context/SongsContext";
import { Song } from "../types";

interface UseSongWorkspaceResult {
  song: Song | null;
  isLoading: boolean;
  error: string | null;
  deleteSongAction: () => Promise<void>;
}

export const useSongWorkspace = (
  bandId: string | undefined,
  songId: string
): UseSongWorkspaceResult => {
  const router = useRouter();
  const { getSongById, removeSong } = useSongsContext();

  // Use context data only for initialization to provide "instant" feel if available
  // We DO NOT sync with context updates to avoid render loops caused by unstable context references
  const initialSong = getSongById(songId);

  const [song, setSong] = useState<Song | null>(initialSong || null);
  const [isLoading, setIsLoading] = useState(!initialSong);
  const [error, setError] = useState<string | null>(null);

  const fetchSong = useCallback(async () => {
    if (!bandId) return;

    // Only set loading if we don't have data
    if (!song) setIsLoading(true);

    try {
      setError(null);
      const songData = await getSong(bandId, songId);
      setSong(songData);
    } catch (err) {
      console.error(err);
      if (!song) {
        setError("Nie udało się pobrać danych utworu.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [bandId, songId]); // song dependency removed to avoid loops

  useEffect(() => {
    fetchSong();
  }, [fetchSong]);

  const deleteSongAction = async () => {
    if (!confirm("Czy na pewno chcesz usunąć ten utwór?")) return;

    try {
      await removeSong(songId);
      router.push("/music");
    } catch (err) {
      console.error(err);
      alert("Wystąpił błąd podczas usuwania.");
    }
  };

  return {
    song,
    isLoading,
    error,
    deleteSongAction,
  };
};
