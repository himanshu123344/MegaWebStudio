"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2, Upload, X } from "lucide-react";
import { api, ghostBtn, primaryBtn, UnauthorizedError } from "./ui";

type Uploaded = { id: string; url: string; name: string; width: number; height: number; size: number };

/** Shrinks a picture in the browser (longest side 1920px, WebP) so uploads stay small and fast. */
async function shrink(file: File): Promise<{ blob: Blob; width: number; height: number }> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1920 / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, width, height);
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/webp", 0.85));
  if (blob && blob.type === "image/webp") return { blob, width, height };
  const jpg = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.85));
  if (!jpg) throw new Error("This picture could not be read.");
  return { blob: jpg, width, height };
}

/** Pick a picture: one uploaded here, or one that ships with the website. */
export default function MediaPicker({
  onPick,
  onClose,
  onUnauthorized,
  flash,
}: {
  onPick: (url: string) => void;
  onClose: () => void;
  onUnauthorized: () => void;
  flash: (msg: string, tone?: "error") => void;
}) {
  const [tab, setTab] = useState<"uploads" | "site">("uploads");
  const [uploads, setUploads] = useState<Uploaded[] | null>(null);
  const [ready, setReady] = useState(true);
  const [library, setLibrary] = useState<string[] | null>(null);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const fail = useCallback(
    (e: unknown) => {
      if (e instanceof UnauthorizedError) return onUnauthorized();
      flash(e instanceof Error ? e.message : "Something went wrong.", "error");
    },
    [flash, onUnauthorized]
  );

  const loadUploads = useCallback(
    () =>
      api<{ ready: boolean; media: Uploaded[] }>("/api/admin/media").then((d) => {
        setReady(d.ready);
        setUploads(d.media);
      }),
    []
  );

  useEffect(() => {
    loadUploads().catch(fail);
    fetch("/api/admin/media/library")
      .then((r) => r.json())
      .then((d: { images: string[] }) => setLibrary(d.images))
      .catch(() => setLibrary([]));
  }, [loadUploads, fail]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const upload = async (file: File) => {
    setBusy(true);
    try {
      const { blob, width, height } = await shrink(file);
      const body = new FormData();
      body.append("file", new File([blob], file.name, { type: blob.type }));
      body.append("name", file.name.replace(/\.[^.]+$/, ""));
      body.append("width", String(width));
      body.append("height", String(height));
      const res = await fetch("/api/admin/media", { method: "POST", body });
      if (res.status === 401) throw new UnauthorizedError("Session expired");
      const d = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!res.ok || !d.url) throw new Error(d.error || "Upload failed.");
      flash("Picture uploaded.");
      onPick(d.url);
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  };

  const remove = async (m: Uploaded) => {
    if (!window.confirm(`Delete "${m.name}"? Pages that use it will show no picture.`)) return;
    try {
      await api(`/api/admin/media?id=${encodeURIComponent(m.id)}`, { method: "DELETE" });
      await loadUploads();
    } catch (e) {
      fail(e);
    }
  };

  const tile = "group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-white/5 hover:border-[#3B6EF5] cursor-pointer";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" role="dialog" aria-modal="true" aria-label="Choose a picture" onClick={onClose}>
      <div className="flex max-h-[85vh] w-full max-w-4xl flex-col rounded-3xl border border-white/10 bg-[#0d1322]" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-6 py-4">
          <h2 className="font-bold text-white">Choose a picture</h2>
          <button type="button" onClick={onClose} className={ghostBtn} aria-label="Close">
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-2 px-6 pt-4">
          {(
            [
              ["uploads", "Your uploads"],
              ["site", "Website pictures"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold cursor-pointer ${tab === id ? "bg-white text-slate-900" : "text-slate-300 hover:text-white"}`}
            >
              {label}
            </button>
          ))}
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (f) void upload(f);
            }}
          />
          <button type="button" onClick={() => fileRef.current?.click()} disabled={busy || !ready} className={`${primaryBtn} ml-auto py-2!`}>
            {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Upload className="h-4 w-4" aria-hidden />} Upload a picture
          </button>
        </div>
        <p className="px-6 pt-2 text-xs text-slate-500">
          JPG, PNG or WebP. Large pictures are made smaller automatically. Use a wide picture for banners and a square one for people.
        </p>
        <div className="flex-1 overflow-y-auto p-6">
          {tab === "uploads" ? (
            !ready ? (
              <p className="text-sm text-amber-300">Uploads work once the database update is done. You can still choose a website picture.</p>
            ) : uploads === null ? (
              <p className="flex items-center gap-2 text-sm text-slate-400">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading…
              </p>
            ) : uploads.length === 0 ? (
              <div className="py-10 text-center text-sm text-slate-400">
                <ImagePlus className="mx-auto mb-3 h-8 w-8 text-slate-500" aria-hidden />
                No uploads yet. Click “Upload a picture” to add one.
              </div>
            ) : (
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {uploads.map((m) => (
                  <li key={m.id} className={tile} onClick={() => onPick(m.url)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={m.url} alt={m.name} className="h-full w-full object-cover" loading="lazy" />
                    <span className="absolute inset-x-0 bottom-0 truncate bg-black/60 px-2 py-1 text-[11px] text-white">{m.name}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        void remove(m);
                      }}
                      className="absolute right-1.5 top-1.5 hidden rounded-lg bg-black/70 p-1.5 text-white hover:bg-red-600 group-hover:block"
                      aria-label={`Delete ${m.name}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            )
          ) : library === null ? (
            <p className="flex items-center gap-2 text-sm text-slate-400">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading…
            </p>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {library.map((src) => (
                <li key={src} className={tile} onClick={() => onPick(src)} title={src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
                  <span className="absolute inset-x-0 bottom-0 truncate bg-black/60 px-2 py-1 text-[11px] text-white">{src.split("/").pop()}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
