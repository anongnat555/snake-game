"use client";

import type { ChangeEvent } from "react";

type PhotoPickerProps = {
  id: string;
  label: string;
  helper: string;
  previewUrl?: string;
  onChange: (file: File, previewUrl: string) => void;
};

export function PhotoPicker({ id, label, helper, previewUrl, onChange }: PhotoPickerProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      onChange(file, String(reader.result));
    };
    reader.readAsDataURL(file);
  }

  return (
    <label
      className="focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-berry block rounded-lg border border-dashed border-berry/35 bg-white p-4 shadow-soft"
      htmlFor={id}
    >
      <div className="flex items-center gap-4">
        <div className="grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-lg bg-rosewater ring-1 ring-petal">
          {previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img alt="" className="h-full w-full object-cover" src={previewUrl} />
          ) : (
            <span className="px-3 text-center text-xs font-black uppercase tracking-[0.16em] text-berry">
              Add photo
            </span>
          )}
        </div>
        <div>
          <p className="text-base font-black text-fig">{label}</p>
          <p className="mt-1 text-sm leading-5 text-ink/65">{helper}</p>
          <span className="mt-3 inline-flex rounded-full bg-mist px-3 py-2 text-xs font-black text-fig ring-1 ring-sage/20">
            Choose image
          </span>
        </div>
      </div>
      <input
        accept="image/*"
        className="sr-only"
        id={id}
        onChange={handleChange}
        type="file"
      />
    </label>
  );
}
