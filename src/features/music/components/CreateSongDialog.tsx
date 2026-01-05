"use client";

import { AppDialog } from "@/components/AppDialog";
import { AppFormButton } from "@/components/AppFormButton";
import { FormInput } from "@/components/FormInput";
import React, { useState } from "react";
import { SongStatus } from "../types";

interface CreateSongDialogProps {
  trigger: React.ReactNode;
  onSubmit: (data: {
    title: string;
    status: SongStatus;
    bpm?: number;
    key?: string;
  }) => Promise<void>;
}

export const CreateSongDialog: React.FC<CreateSongDialogProps> = ({
  trigger,
  onSubmit,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState<SongStatus>("IN_PROGRESS");
  const [bpm, setBpm] = useState("");
  const [key, setKey] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      setIsSubmitting(true);
      await onSubmit({
        title,
        status,
        bpm: bpm ? parseInt(bpm) : undefined,
        key: key || undefined,
      });
      setTitle("");
      setBpm("");
      setKey("");
      setStatus("IN_PROGRESS");
      setIsOpen(false);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AppDialog
      title="Nowy utwór"
      description="Podaj dane nowego utworu, aby rozpocząć nad nim pracę."
      trigger={trigger}
      open={isOpen}
      onOpenChange={setIsOpen}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <FormInput
          label="Tytuł utworu"
          placeholder="Wpisz tytuł utworu..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <FormInput
            label="BPM"
            type="number"
            placeholder="np. 120"
            value={bpm}
            onChange={(e) => setBpm(e.target.value)}
          />
          <FormInput
            label="Tonacja"
            placeholder="np. C-moll"
            value={key}
            onChange={(e) => setKey(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <label className="text-slate-300 font-medium text-sm">Status</label>
          <div className="grid grid-cols-3 gap-2">
            {(["SKETCH", "IN_PROGRESS", "READY"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(s)}
                className={`py-2 rounded-lg border text-xs font-bold uppercase transition-all
                  ${
                    status === s
                      ? "bg-brand-500/20 border-brand-500 text-brand-400"
                      : "bg-slate-900 border-slate-800 text-slate-500 hover:bg-slate-800"
                  }
                `}
              >
                {s === "SKETCH"
                  ? "Szkic"
                  : s === "IN_PROGRESS"
                  ? "W trakcie"
                  : "Gotowy"}
              </button>
            ))}
          </div>
        </div>

        <AppFormButton isLoading={isSubmitting} disabled={!title.trim()}>
          Stwórz utwór
        </AppFormButton>
      </form>
    </AppDialog>
  );
};
