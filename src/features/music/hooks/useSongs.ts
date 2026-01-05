import { useEffect, useState, useCallback } from "react";
import { getSongs, createSong, updateSong, deleteSong } from "../api/songs.api";
import { Song, CreateSongData, UpdateSongData } from "../types";

interface UseSongsResult {
  songs: Song[];
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  addSong: (data: CreateSongData) => Promise<Song>;
  editSong: (songId: string, data: UpdateSongData) => Promise<Song>;
  removeSong: (songId: string) => Promise<void>;
}

export const useSongs = (bandId: string | undefined): UseSongsResult => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(!!bandId);
  const [error, setError] = useState<string | null>(null);

  const fetchSongs = useCallback(async () => {
    if (!bandId) {
      setSongs([]);
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      const data = await getSongs(bandId);
      setSongs(data);
    } catch (err) {
      console.error(err);
      setError('Nie udało się pobrać listy utworów.');
    } finally {
      setIsLoading(false);
    }
  }, [bandId]);

  useEffect(() => {
    fetchSongs();
  }, [fetchSongs]);

  const addSong = async (data: CreateSongData): Promise<Song> => {
    if (!bandId) throw new Error('Brak wybranego zespołu');
    try {
      const newSong = await createSong(bandId, data);
      setSongs((prev) => [newSong, ...prev]);
      return newSong;
    } catch (err) {
      console.error(err);
      throw new Error('Nie udało się utworzyć utworu.');
    }
  };

  const editSong = async (songId: string, data: UpdateSongData): Promise<Song> => {
    if (!bandId) throw new Error('Brak wybranego zespołu');
    try {
      const updated = await updateSong(bandId, songId, data);
      setSongs((prev) => prev.map((s) => (s.id === songId ? updated : s)));
      return updated;
    } catch (err) {
      console.error(err);
      throw new Error('Nie udało się zaktualizować utworu.');
    }
  };

  const removeSong = async (songId: string): Promise<void> => {
    if (!bandId) throw new Error('Brak wybranego zespołu');
    try {
      await deleteSong(bandId, songId);
      setSongs((prev) => prev.filter((s) => s.id !== songId));
    } catch (err) {
      console.error(err);
      throw new Error('Nie udało się usunąć utworu.');
    }
  };

  return {
    songs,
    isLoading,
    error,
    refresh: fetchSongs,
    addSong,
    editSong,
    removeSong,
  };
};
