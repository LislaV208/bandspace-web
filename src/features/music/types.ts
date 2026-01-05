export type SongStatus = 'SKETCH' | 'IN_PROGRESS' | 'READY';

export interface Song {
  id: string;
  title: string;
  status: SongStatus;
  bpm: number | null;
  key: string | null;
  lyrics: string | null;
  bandId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSongData {
  title: string;
  status?: SongStatus;
  bpm?: number;
  key?: string;
  lyrics?: string;
}

export interface UpdateSongData extends Partial<CreateSongData> {}
