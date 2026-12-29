import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Announcements() {
  const [news, setNews] = useState([]);
  const [problem, setProblem] = useState("Loading announcements…");

  useEffect(() => {
    const url = `${import.meta.env.VITE_API_URL}/api/announcements`;
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`status ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setNews(data);
        setProblem(data.length ? "" : "The server is working, but no announcement is saved yet.");
      })
      .catch((err) => setProblem(`Could not load ${url} (${err.message})`));
  }, []);

  // Temporary: show the reason on screen while testing
  if (problem) return <p className="bg-yellow-100 p-6 text-center text-black">{problem}</p>;

  return (
    <section className="mx-auto max-w-5xl px-5 py-16 text-[#0F1F4B]">
      <h2 className="text-center font-serif text-4xl font-bold">Announcements</h2>
      <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[#E8751A]" />

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {news.slice(0, 3).map((item, i) => (
          <motion.article
            key={item._id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            transition={{ delay: i * 0.12 }}
            className="rounded-2xl border-t-4 border-[#E8751A] bg-white p-6 shadow-xl"
          >
            <p className="text-sm text-slate-500">
              {new Date(item.createdAt).toLocaleDateString("en-NG", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
            <h3 className="mt-2 font-serif text-xl font-semibold">{item.title}</h3>
            <p className="mt-2 whitespace-pre-line text-slate-700">{item.body}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}