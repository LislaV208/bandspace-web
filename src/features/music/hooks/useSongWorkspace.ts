import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Song } from "../types";
import { getSong, deleteSong } from "../api/songs.api";
import { useSongsContext } from "../context/SongsContext";

interface UseSongWorkspaceResult {
  song: Song | null;
  isLoading: boolean;
  error: string | null;
  deleteSongAction: () => Promise<void>;
}

export const useSongWorkspace = (bandId: string | undefined, songId: string): UseSongWorkspaceResult => {
  const router = useRouter();
  const { getSongById, refreshSongs } = useSongsContext();
  
  // 1. Próbujemy pobrać z kontekstu (synchronous)
  const initialSong = getSongById(songId);
  
  const [song, setSong] = useState<Song | null>(initialSong || null);
  const [isLoading, setIsLoading] = useState(!initialSong); // Jeśli mamy dane, nie ładujemy UI
  const [error, setError] = useState<string | null>(null);

  const fetchSong = useCallback(async () => {
    if (!bandId) return;
    
    // Jeśli nie mieliśmy danych z kontekstu, pokazujemy loader
    if (!initialSong) setIsLoading(true);
    
    try {
      setError(null);
      // Zawsze pobieramy najświeższe dane (Stale-While-Revalidate)
      const songData = await getSong(bandId, songId);
      setSong(songData);
    } catch (err) {
      console.error(err);
      if (!initialSong) {
          setError("Nie udało się pobrać danych utworu.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [bandId, songId, initialSong]);

  useEffect(() => {
    fetchSong();
  }, [fetchSong]);

  const deleteSongAction = async () => {
    if (!bandId) return;
    if (!confirm("Czy na pewno chcesz usunąć ten utwór?")) return;
    
    try {
      await deleteSong(bandId, songId);
      await refreshSongs(); // Odśwież listę w kontekście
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
