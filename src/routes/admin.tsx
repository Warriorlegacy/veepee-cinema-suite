import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, useEffect, type FormEvent } from "react";
import { Lock, Trash2, Upload, LogOut, Loader2, Images, Plus, X } from "lucide-react";
import {
  listServices,
  listServiceImages,
  isAdminUnlocked,
  unlockAdmin,
  lockAdmin,
  createService,
  deleteService,
  addServiceImage,
  deleteServiceImage,
} from "@/lib/services.functions";
import { ICON_NAMES, getServiceIcon } from "@/lib/service-icons";
import { ServiceImage } from "@/components/service-image";
import {
  validateImageFile,
  resizeToVariants,
  GALLERY_WIDTHS,
} from "@/lib/image-resize";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Admin · VEEPEE Engineers" },
      { name: "description", content: "Admin panel for VEEPEE Engineers." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const { data: gate, isLoading } = useQuery({
    queryKey: ["admin-gate"],
    queryFn: () => isAdminUnlocked(),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[color:var(--background)] text-[color:var(--ink)] flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-[color:var(--accent-ink)]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[color:var(--background)] text-[color:var(--ink)]">
      {gate?.unlocked ? <AdminDashboard /> : <UnlockGate />}
    </div>
  );
}

function UnlockGate() {
  const qc = useQueryClient();
  const unlock = useServerFn(unlockAdmin);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(false);
    try {
      const res = await unlock({ data: { password } });
      if (res.ok) {
        await qc.invalidateQueries({ queryKey: ["admin-gate"] });
      } else {
        setError(true);
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <Lock className="h-5 w-5 text-[color:var(--accent-ink)]" />
          <h1 className="text-xl font-medium">Admin Access</h1>
        </div>
        <label className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]">
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoFocus
          className="field"
        />
        {error && (
          <p className="mt-3 text-sm text-[color:var(--destructive)]">Incorrect password.</p>
        )}
        <button
          type="submit"
          disabled={busy || !password}
          className="btn btn-primary mt-6 w-full disabled:opacity-50"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Unlock"}
        </button>
      </form>
    </div>
  );
}

function AdminDashboard() {
  const qc = useQueryClient();
  const { data: services = [] } = useQuery({
    queryKey: ["services"],
    queryFn: () => listServices(),
  });
  const lock = useServerFn(lockAdmin);
  const create = useServerFn(createService);
  const remove = useServerFn(deleteService);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState(ICON_NAMES[0]);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileErr, setFileErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!file) { setPreview(null); return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function onPickFile(f: File | null) {
    setFileErr(null);
    if (!f) { setFile(null); return; }
    const err = validateImageFile(f);
    if (err) { setFileErr(err); setFile(null); return; }
    setFile(f);
  }

  const delMut = useMutation({
    mutationFn: (id: string) => remove({ data: { id } }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["services"] });
    },
  });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const fd = new FormData();
      fd.set("name", name);
      fd.set("description", description);
      fd.set("icon", icon);
      if (file) fd.set("image", file);
      await create({ data: fd });
      setName("");
      setDescription("");
      setFile(null);
      setMsg("Service added.");
      await qc.invalidateQueries({ queryKey: ["services"] });
    } catch (err) {
      setMsg((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function onLock() {
    await lock();
    await qc.invalidateQueries({ queryKey: ["admin-gate"] });
  }

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-16">
      <div className="flex items-center justify-between mb-10">
        <div>
          <p className="mono text-[11px] text-[color:var(--ink-muted)]">
            VEEPEE · Admin
          </p>
          <h1 className="text-3xl font-medium tracking-[-0.02em] mt-2">Services</h1>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/"
            className="mono text-[12px] text-[color:var(--ink-muted)] hover:text-[color:var(--ink)]"
          >
            View site
          </a>
          <button
            onClick={onLock}
            className="btn btn-secondary btn-sm"
          >
            <LogOut className="h-4 w-4" /> Lock
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[380px,1fr] gap-10">
        {/* Add form */}
        <form
          onSubmit={onSubmit}
          className="card p-6 h-fit sticky top-24"
        >
          <h2 className="text-xl font-medium mb-5">Add a service</h2>

          <label className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]">
            Name
          </label>
          <input
            required
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="field mb-4"
          />

          <label className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]">
            Description
          </label>
          <textarea
            required
            maxLength={400}
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="field mb-4 resize-none"
          />

          <label className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]">
            Icon
          </label>
          <select
            value={icon}
            onChange={(e) => setIcon(e.target.value)}
            className="field mb-4"
          >
            {ICON_NAMES.map((n) => (
              <option key={n} value={n} className="bg-[color:var(--card)]">
                {n}
              </option>
            ))}
          </select>

          <label className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]">
            Sample image
          </label>
          <label className="flex items-center gap-2 px-3 py-2 border border-dashed border-[color:var(--border)] rounded-md cursor-pointer hover:border-magenta transition-colors mb-2">
            <Upload className="h-4 w-4 text-[color:var(--accent-ink)]" />
            <span className="text-sm text-[color:var(--ink-soft)] truncate">
              {file ? file.name : "Choose an image (JPG/PNG/WebP, ≤5 MB)"}
            </span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => onPickFile(e.target.files?.[0] ?? null)}
              className="hidden"
            />
          </label>
          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="mb-2 h-32 w-full object-cover rounded-md border hairline"
            />
          )}
          {fileErr && <p className="mb-2 text-xs text-[color:var(--destructive)]">{fileErr}</p>}

          {msg && (
            <p className="text-sm text-[color:var(--ink-soft)] mb-3">{msg}</p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="btn btn-primary mt-3 w-full disabled:opacity-50"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Add Service"}
          </button>
        </form>

        {/* List */}
        <div className="grid grid-cols-1 gap-5">
          {services.map((s) => {
            const Icon = getServiceIcon(s.icon);
            return (
              <div
                key={s.id}
                className="card overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-[220px,1fr]">
                  <div className="aspect-[4/3] md:aspect-auto overflow-hidden bg-[color:var(--raised)]">
                    <ServiceImage
                      src={s.image_url}
                      alt={s.name}
                      className="h-full w-full object-cover"
                      sizes="220px"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-[color:var(--accent-ink)]" />
                          <h3 className="text-[15px] font-medium truncate">{s.name}</h3>
                        </div>
                        <p className="mt-1 text-sm text-[color:var(--ink-soft)] line-clamp-2">
                          {s.description}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          if (confirm(`Delete "${s.name}"?`)) delMut.mutate(s.id);
                        }}
                        className="shrink-0 p-2 rounded-md border hairline text-[color:var(--ink-soft)] hover:text-[color:var(--destructive)] hover:border-red-400/40 transition-colors"
                        aria-label="Delete service"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <GalleryManager serviceId={s.id} serviceName={s.name} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ─────────── Per-service gallery uploader ─────────── */
function GalleryManager({ serviceId, serviceName }: { serviceId: string; serviceName: string }) {
  const qc = useQueryClient();
  const add = useServerFn(addServiceImage);
  const remove = useServerFn(deleteServiceImage);
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [caption, setCaption] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (!file) { setPreview(null); return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function onPick(f: File | null) {
    setErr(null);
    if (!f) { setFile(null); return; }
    const v = validateImageFile(f);
    if (v) { setErr(v); setFile(null); return; }
    setFile(f);
  }

  const { data: images = [] } = useQuery({
    queryKey: ["service-images", serviceId],
    queryFn: () => listServiceImages({ data: { serviceId } }),
    enabled: open,
  });

  const delMut = useMutation({
    mutationFn: (id: string) => remove({ data: { id } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["service-images", serviceId] }),
  });

  async function onAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!file) return;
    setBusy(true);
    setErr(null);
    try {
      const fd = new FormData();
      fd.set("service_id", serviceId);
      fd.set("caption", caption);
      // Resize client-side into responsive variants so the detail gallery loads fast.
      try {
        const variants = await resizeToVariants(file, GALLERY_WIDTHS);
        for (const v of variants) {
          fd.set(`image_${v.width}`, new File([v.blob], `${v.width}.jpg`, { type: "image/jpeg" }));
        }
      } catch {
        // Fallback: send original if resize fails (e.g. HEIC via createImageBitmap failure).
        fd.set("image", file);
      }
      await add({ data: fd });
      setFile(null);
      setCaption("");
      await qc.invalidateQueries({ queryKey: ["service-images", serviceId] });
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-4 border-t hairline pt-4">
      <button
        onClick={() => setOpen((v) => !v)}
        className="mono inline-flex items-center gap-2 text-[11px] text-[color:var(--ink-muted)] hover:text-[color:var(--ink)]"
      >
        <Images className="h-4 w-4 text-[color:var(--accent-ink)]" />
        {open ? "Hide" : "Manage"} gallery ({images.length})
      </button>

      {open && (
        <div className="mt-4 space-y-4">
          {images.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {images.map((img) => (
                <div key={img.id} className="relative rounded-md overflow-hidden border hairline group">
                  <div className="aspect-[4/3] bg-[color:var(--raised)]">
                    <ServiceImage
                      src={img.url}
                      alt={img.caption ?? serviceName}
                      responsive
                      className="h-full w-full object-cover"
                      sizes="200px"
                    />
                  </div>
                  {img.caption && (
                    <p className="p-2 text-[11px] text-[color:var(--ink-soft)] line-clamp-2">{img.caption}</p>
                  )}
                  <button
                    onClick={() => {
                      if (confirm("Delete this image?")) delMut.mutate(img.id);
                    }}
                    className="absolute top-1 right-1 p-1 rounded bg-[color:var(--deep)] text-[color:var(--ink)] opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Delete image"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <form onSubmit={onAdd} className="flex flex-col gap-2">
            <div className="flex flex-col sm:flex-row gap-2 items-stretch">
              <label className="flex-1 flex items-center gap-2 px-3 py-2 border border-dashed border-[color:var(--border)] rounded-md cursor-pointer hover:border-magenta transition-colors">
                <Upload className="h-4 w-4 text-[color:var(--accent-ink)]" />
                <span className="text-sm text-[color:var(--ink-soft)] truncate">
                  {file ? file.name : "Add image (JPG/PNG/WebP, ≤5 MB)"}
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => onPick(e.target.files?.[0] ?? null)}
                  className="hidden"
                />
              </label>
              <input
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Caption (optional)"
                maxLength={160}
                className="field flex-1"
              />
              <button
                type="submit"
                disabled={!file || busy}
                className="btn btn-primary btn-sm disabled:opacity-50"
              >
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Plus className="h-3 w-3" /> Upload</>}
              </button>
            </div>
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="h-24 w-32 object-cover rounded-md border hairline"
              />
            )}
          </form>
          {err && <p className="text-xs text-[color:var(--destructive)]">{err}</p>}
        </div>
      )}
    </div>
  );
}
