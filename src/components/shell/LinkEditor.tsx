"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";
import { CATEGORIES } from "@/data/links";
import { useStore } from "@/lib/store";

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[10px] uppercase tracking-[0.3em] text-titanium">
        {label}
      </span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-frost outline-none transition-colors duration-300 placeholder:text-titanium/75 focus:border-white/25"
      />
    </label>
  );
}

/** Glass modal: add / edit a link (name, desc, url, category, tags, icon). */
export default function LinkEditor() {
  const { store, links, api } = useStore();
  const editing = store.editing;
  const existing = editing?.id ? links.find((l) => l.id === editing.id) : undefined;

  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [url, setUrl] = useState("");
  const [cat, setCat] = useState<string>(CATEGORIES[0]);
  const [tags, setTags] = useState("");
  const [icon, setIcon] = useState("");

  useEffect(() => {
    if (!editing) return;
    const apply = () => {
      setName(existing?.name ?? "");
      setDesc(existing?.desc ?? "");
      setUrl(existing?.url ?? "");
      setCat(existing?.cat ?? editing.cat ?? CATEGORIES[0]);
      setTags((existing?.tags ?? []).join(", "));
      setIcon(existing?.icon ?? "");
    };
    apply();
  }, [editing, existing]);

  if (!editing) return null;
  const isNew = !existing;

  const onFile = (f: File | undefined) => {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => setIcon(String(r.result));
    r.readAsDataURL(f);
  };

  const save = () => {
    if (!name.trim() || !url.trim()) return;
    const id =
      existing?.id ??
      `u${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 24)}${Date.now() % 1000}`;
    api.saveLink(
      {
        id,
        name: name.trim(),
        desc: desc.trim(),
        url: url.trim(),
        cat,
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
        icon: icon || undefined,
      },
      isNew
    );
    api.openEditor(null);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center px-4">
      <button
        aria-label="Close"
        onClick={() => api.openEditor(null)}
        className="absolute inset-0 bg-black/45 backdrop-blur-[3px]"
      />
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="glass glass-edge relative w-[min(460px,92vw)] p-6"
      >
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-medium text-frost">
            {isNew ? "Add link" : "Edit link"}
          </h3>
          <button
            onClick={() => api.openEditor(null)}
            className="rounded-full p-1.5 text-titanium hover:bg-white/10 hover:text-frost"
          >
            <X size={16} />
          </button>
        </div>
        <div className="space-y-4">
          <Field label="Name" value={name} onChange={setName} placeholder="Radiance LLM" />
          <Field label="Description" value={desc} onChange={setDesc} placeholder="What it is" />
          <Field label="URL" value={url} onChange={setUrl} placeholder="https://…" />
          <div className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className="mb-1 block text-[10px] uppercase tracking-[0.3em] text-titanium">
                Category
              </span>
              <select
                value={cat}
                onChange={(e) => setCat(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-frost outline-none focus:border-white/25"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c} className="bg-[#0a0d16]">
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <Field
              label="Tags (comma)"
              value={tags}
              onChange={setTags}
              placeholder="api, llm"
            />
          </div>
          <div>
            <span className="mb-1 block text-[10px] uppercase tracking-[0.3em] text-titanium">
              Icon (auto favicon if empty)
            </span>
            <div className="flex items-center gap-3">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => onFile(e.target.files?.[0])}
                className="text-xs text-titanium file:mr-3 file:rounded-full file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-xs file:text-frost"
              />
              {icon && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={icon} alt="" className="h-7 w-7 rounded-lg object-cover" />
              )}
            </div>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={() => api.openEditor(null)}
            className="rounded-full px-4 py-2 text-sm text-titanium hover:text-frost"
          >
            Cancel
          </button>
          <button
            onClick={save}
            className="glass glass-edge rounded-full px-5 py-2 text-sm font-medium text-frost transition-transform duration-300 hover:scale-[1.03]"
          >
            Save
          </button>
        </div>
      </motion.div>
    </div>
  );
}