import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaRegCalendarAlt } from "react-icons/fa";
import { api } from "../Library/api";

// dates are read as UTC so the day never shifts
const part = (d, options) =>
  new Date(d).toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });

const formatDate = (d) => part(d, { dateStyle: "full" });

// "Today", "Tomorrow" or "In 5 days"
function countdown(date) {
  const today = new Date().toLocaleDateString("en-CA");
  const days = Math.round((new Date(date.slice(0, 10)) - new Date(today)) / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  return `In ${days} days`;
}

function DateBadge({ date }) {
  return (
    <div className="w-20 shrink-0 overflow-hidden rounded-2xl bg-white text-center shadow-lg ring-1 ring-[#14213d]/10">
      <p className="bg-[#f77f00] py-1 text-sm font-bold uppercase text-[#14213d]">
        {part(date, { month: "short" })}
      </p>
      <p className="py-2 text-3xl font-extrabold text-[#14213d]">{part(date, { day: "numeric" })}</p>
    </div>
  );
}

// the whole flyer is shown, never cropped
function Flyer({ program, className }) {
  return (
    <div className={`flex items-center justify-center bg-[#14213d]/5 ${className}`}>
      {program.imageUrl ? (
        <a href={program.imageUrl} target="_blank" rel="noreferrer" className="h-full w-full">
          <img src={program.imageUrl} alt={program.title} className="h-full w-full object-contain" />
        </a>
      ) : (
        <FaRegCalendarAlt aria-hidden="true" className="text-6xl text-[#14213d]/25" />
      )}
    </div>
  );
}

export default function Programs() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/gallery?type=program")
      .then((data) => {
        const uploads = Array.isArray(data) ? data : data.photos || [];
        const today = new Date().toLocaleDateString("en-CA");
        setPrograms(
          uploads
            .filter((x) => x.date && x.date.slice(0, 10) >= today)
            .sort((x, y) => x.date.localeCompare(y.date))
        );
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const [next, ...later] = programs;

  return (
    <main className="bg-slate-50 text-[#14213d]">
      <header className="bg-gradient-to-br from-[#14213d] to-[#1e3a8a] px-6 pb-32 pt-36 text-center text-white">
        <p className="font-semibold uppercase tracking-widest text-[#f77f00]">Join us</p>
        <h1 className="mt-3 font-serif text-4xl font-bold md:text-6xl">Upcoming programs</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
          Come and worship, serve and fellowship with us.
        </p>
      </header>

      <section className="relative mx-auto -mt-20 max-w-5xl px-6 pb-16">
        {loading && (
          <div role="status" className="rounded-3xl bg-white p-10 text-center shadow-xl">
            Loading programs...
          </div>
        )}

        {!loading && (error || !next) && (
          <div className="rounded-3xl bg-white p-10 text-center shadow-xl">
            <FaRegCalendarAlt aria-hidden="true" className="mx-auto text-5xl text-[#f77f00]" />
            <p className="mt-4 text-lg">
              {error || "No upcoming programs yet. Please check back soon."}
            </p>
          </div>
        )}

        {/* the nearest program gets the big card */}
        {next && (
          <article className="grid overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">
            <Flyer program={next} className="h-80 md:h-[28rem]" />
            <div className="flex flex-col justify-center gap-5 p-8 md:p-10">
              <span className="self-start rounded-full bg-[#f77f00]/15 px-4 py-1 font-semibold">
                Next program · {countdown(next.date)}
              </span>
              <DateBadge date={next.date} />
              <h2 className="font-serif text-3xl font-bold md:text-4xl">{next.title}</h2>
              <p className="text-lg text-[#14213d]/70">{formatDate(next.date)}</p>
            </div>
          </article>
        )}

        {later.length > 0 && (
          <>
            <h2 className="mt-16 font-serif text-3xl font-bold">More to look forward to</h2>
            <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {later.map((p) => (
                <li key={p._id} className="overflow-hidden rounded-3xl bg-white shadow-lg">
                  <Flyer program={p} className="h-72" />
                  <div className="flex items-start gap-4 p-5">
                    <DateBadge date={p.date} />
                    <div>
                      <h3 className="font-serif text-xl font-bold">{p.title}</h3>
                      <p className="mt-2 text-sm font-semibold text-[#14213d]/60">
                        {countdown(p.date)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="mt-14 text-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-3 rounded-full bg-[#f77f00] px-8 py-3 font-semibold hover:bg-[#14213d] hover:text-white"
          >
            See past programs <FaArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}