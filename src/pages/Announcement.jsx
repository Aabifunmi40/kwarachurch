
import { useEffect, useState } from "react";
import { api } from "../Library/api";

export default function Announcement() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    api("/announcements")
      .then((data) => {
        setItems(Array.isArray(data) ? data : data.announcements || []);
        setStatus("done");
      })
      .catch((err) => {
        console.error(err);
        setStatus("error");
      });
  }, []);

  return (
    <section className="bg-cream px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-extrabold text-navy md:text-4xl">
          Announcements
        </h2>

        <p className="mt-4 text-center text-navy/60">
          {status === "loading" && "Loading announcements..."}
          {status === "error" && "Could not load announcements."}
          {status === "done" && items.length === 0 && "No announcements yet."}
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((a) => (
            <article key={a._id} className="rounded-[2rem] bg-white p-8 shadow-lg shadow-navy/10">
              <h3 className="text-xl font-bold text-navy">{a.title}</h3>
              <p className="mt-3 text-navy/70">{a.body || a.content || a.message}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}