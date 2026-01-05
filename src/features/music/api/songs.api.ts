import { api } from "@/lib/api-client";
import { CreateSongData, Song, UpdateSongData } from "../types";

export const getSongs = async (bandId: string): Promise<Song[]> => {
  return api.get<Song[]>(`/bands/${bandId}/songs`);
};

export const getSong = async (bandId: string, songId: string): Promise<Song> => {
  return api.get<Song>(`/bands/${bandId}/songs/${songId}`);
};

export const createSong = async (bandId: string, data: CreateSongData): Promise<Song> => {
  return api.post<Song>(`/bands/${bandId}/songs`, data);
};

export const updateSong = async (bandId: string, songId: string, data: UpdateSongData): Promise<Song> => {
  return api.patch<Song>(`/bands/${bandId}/songs/${songId}`, data);
};

export const deleteSong = async (bandId: string, songId: string): Promise<void> => {
  return api.delete(`/bands/${bandId}/songs/${songId}`);
};
