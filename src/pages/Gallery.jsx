import { useCallback, useEffect, useState } from "react";
import film from "../assets/film.jpeg";
import kwara2 from "../assets/kwara2.jpeg";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/(api)?\/?$/, "");
const NAVY = "#0F1F4B";
const ORANGE = "#E8751A";

// Pictures kept in the project. Type a caption in "title" if you want one.
const featured = [
  { id: "film", src: film, title: "" },
  { id: "kwara2", src: kwara2, title: "" },
];

// Ask Cloudinary for a smaller, faster copy without cropping
const resize = (url, w) => url.replace("/upload/", `/upload/f_auto,q_auto,c_limit,w_${w}/`);

export default function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [status, setStatus] = useState("loading");

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const res = await fetch(`${API_URL}/api/gallery`);
      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      setPhotos(data.filter((p) => p.category !== "Upcoming program"));
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <main className="min-h-screen bg-[#F6F7FB]" style={{ color: NAVY }}>
      <header className="px-6 pb-16 pt-32 text-white" style={{ background: NAVY }}>
        <div className="mx-auto max-w-6xl">
          <h1 className="font-serif text-4xl font-bold md:text-6xl">Our gallery</h1>
          <div className="mt-4 h-1 w-20 rounded-full" style={{ background: ORANGE }} />
          <p className="mt-5 max-w-xl font-serif text-lg italic text-white/80">
            “Snatch others from the fire and save them” (Jude 1:23a)
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
        {/* the two project pictures, side by side and never cropped */}
        <div className="mb-10 grid items-start gap-6 md:grid-cols-2">
          {featured.map((f) => (
            <figure key={f.id} className="overflow-hidden rounded-2xl bg-white shadow-lg">
              <img src={f.src} alt={f.title || "Ministry picture"} className="block h-auto w-full" />
              {f.title && <figcaption className="px-4 py-3 font-serif font-semibold">{f.title}</figcaption>}
            </figure>
          ))}
        </div>

        {status === "loading" && <p className="text-center">Loading photos…</p>}
        {status === "error" && (
          <p className="text-center">
            The photos could not load.{" "}
            <button type="button" onClick={load} className="font-semibold underline">Try again</button>
          </p>
        )}

        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {photos.map((p) => (
            <figure key={p._id} className="mb-6 break-inside-avoid overflow-hidden rounded-xl bg-white shadow-md">
              <img src={resize(p.imageUrl, 900)} alt={p.title} className="block h-auto w-full" />
              <figcaption className="px-4 py-3 font-serif font-semibold">{p.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}