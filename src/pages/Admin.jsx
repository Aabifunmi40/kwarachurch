import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { api } from "../Library/api";

const PROGRAM = "Upcoming program";
const input = "w-full rounded-lg border border-slate-300 px-4 py-3";
const button = "rounded-full bg-[#0F1F4B] px-6 py-3 font-semibold text-white disabled:opacity-50";
const toList = (data, key) => (Array.isArray(data) ? data : data[key] || []);

export default function Admin() {
  const [token, setToken] = useState(() => localStorage.getItem("adminToken"));
  const [tab, setTab] = useState("Gallery");
  const [photos, setPhotos] = useState([]);
  const [news, setNews] = useState([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const logout = () => {
    localStorage.removeItem("adminToken");
    setToken(null);
  };

  const load = useCallback(async () => {
    try {
      const [g, a] = await Promise.all([api("/gallery?type=all"), api("/announcements")]);
      setPhotos(toList(g, "photos"));
      setNews(toList(a, "announcements"));
    } catch {
      setMessage("Could not load from the server.");
    }
  }, []);

  useEffect(() => { if (token) load(); }, [token, load]);

  const run = async (task, done) => {
    setBusy(true);
    setMessage("");
    try {
      await task();
      setMessage(done);
    } catch (err) {
      if (err.status === 401 && token) logout();
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  };

  const submit = (e, task, done) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    run(async () => {
      await task(data);
      form.reset();
      await load();
    }, done);
  };

  const login = (e) =>
    submit(e, async (data) => {
      const res = await api("/auth/login", { method: "POST", body: Object.fromEntries(data) });
      localStorage.setItem("adminToken", res.token);
      setToken(res.token);
    }, "");

  const uploadPhoto = (e) =>
    submit(e, (data) => api("/gallery", { method: "POST", body: data, token }), "Uploaded");

  const postNews = (e) =>
    submit(e, (data) => api("/announcements", { method: "POST", body: Object.fromEntries(data), token }), "Announcement posted");

  const remove = (path, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    run(async () => {
      await api(path, { method: "DELETE", token });
      await load();
    }, "Deleted");
  };

  if (!token)
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0F1F4B] p-5">
        <motion.form
          onSubmit={login}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm space-y-4 rounded-t-[6rem] rounded-b-2xl bg-white p-8 pt-16"
        >
          <h1 className="text-center font-serif text-3xl font-bold text-[#0F1F4B]">Admin login</h1>
          <input name="email" type="email" required placeholder="Email" className={input} />
          <input name="password" type="password" required placeholder="Password" className={input} />
          <button disabled={busy} className={`${button} w-full`}>{busy ? "Logging in…" : "Log in"}</button>
          <p role="status" className="text-center text-sm text-red-600">{message}</p>
        </motion.form>
      </main>
    );

  const isGallery = tab === "Gallery";
  const isProgram = tab === "Programs";
  const isUpload = isGallery || isProgram;
  const pictures = photos.filter((p) => p.category !== PROGRAM);
  const programs = photos.filter((p) => p.category === PROGRAM);
  const items = isGallery ? pictures : isProgram ? programs : news;
  const tabs = [
    { id: "Gallery", label: "Gallery", count: pictures.length },
    { id: "Programs", label: "Programs", count: programs.length },
    { id: "Announcements", label: "Announcements", count: news.length },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-5 pb-16 pt-32 text-[#0F1F4B]">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between">
          <h1 className="font-serif text-3xl font-bold">Dashboard</h1>
          <button type="button" onClick={logout} className="font-semibold underline">Log out</button>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button key={t.id} type="button" onClick={() => { setTab(t.id); setMessage(""); }}
              className={`rounded-full border-b-4 px-4 py-2 font-semibold ${tab === t.id ? "border-[#E8751A] bg-white shadow" : "border-transparent"}`}>
              {t.label} ({t.count})
            </button>
          ))}
        </div>

        <p role="status" className="my-3 min-h-6 font-semibold text-[#E8751A]">{message}</p>

        {isUpload ? (
          <form key={tab} onSubmit={uploadPhoto} className="space-y-3 rounded-2xl bg-white p-5 shadow">
            <input name="title" required placeholder={isProgram ? "Program title" : "Photo title"} className={input} />
            {isProgram && <input type="hidden" name="category" value={PROGRAM} />}
            <label className="block text-sm font-semibold">
              {isProgram ? "Program date" : "Photo date (optional)"}
              <input name="date" type="date" required={isProgram} className={input} />
            </label>
            <input name="image" type="file" accept="image/*" required className={input} />
            <button disabled={busy} className={button}>{busy ? "Uploading…" : isProgram ? "Upload program" : "Upload photo"}</button>
          </form>
        ) : (
          <form key="a" onSubmit={postNews} className="space-y-3 rounded-2xl bg-white p-5 shadow">
            <input name="title" required placeholder="Announcement title" className={input} />
            <textarea name="body" required rows="4" placeholder="Details" className={input} />
            <button disabled={busy} className={button}>{busy ? "Posting…" : "Post"}</button>
          </form>
        )}

        <ul className={`mt-8 grid gap-4 ${isUpload ? "grid-cols-2 md:grid-cols-4" : ""}`}>
          <AnimatePresence>
            {items.map((item) => (
              <motion.li key={item._id} layout initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                className="rounded-xl bg-white p-3 shadow">
                {item.imageUrl && (
                  <img src={item.imageUrl} alt="" className={`mb-2 rounded-lg object-cover ${isUpload ? "aspect-square w-full" : "max-h-48"}`} />
                )}
                <p className="font-semibold">{item.title}</p>
                {!isUpload && <p className="text-slate-600">{item.body}</p>}
                <button type="button" className="mt-2 text-sm text-red-600 underline"
                  onClick={() => remove(`/${isUpload ? "gallery" : "announcements"}/${item._id}`, item.title)}>
                  Delete
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </main>
  );
}