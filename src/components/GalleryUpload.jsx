import { useState } from "react";
import { api } from "../Library/api";

export default function GalleryUpload() {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const body = new FormData();
    body.append("title", title);
    body.append("image", file);

    setBusy(true);
    setMessage("");
    try {
      await api("/gallery", { method: "POST", body, token: localStorage.getItem("token") });
      setMessage("Photo uploaded.");
      setTitle("");
      setFile(null);
      form.reset();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl bg-white p-6 shadow">
      <h2 className="text-xl font-bold text-navy">Add Program Photo</h2>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Program name" required className="w-full rounded-lg border p-3" />
      <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} required />
      <button disabled={busy} className="block rounded-lg bg-flame px-6 py-3 font-semibold text-white disabled:opacity-50">
        {busy ? "Uploading..." : "Upload"}
      </button>
      {message && <p>{message}</p>}
    </form>
  );
}