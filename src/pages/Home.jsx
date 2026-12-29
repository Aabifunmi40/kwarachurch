import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Announcement from "../pages/Announcement";
import {
  FaFire,
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaHandHoldingHeart,
  FaTheaterMasks,
  FaPrayingHands,
  FaBookOpen,
  FaChurch,
  FaQuoteLeft,
  FaArrowRight,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

import pastorandmrs from "../assets/pastorandmrs.jpeg";
import pastor from "../assets/pastor.jpeg";
import kwara2 from "../assets/kwara2.jpeg";
import film from "../assets/film.jpeg";
import film2 from "../assets/film2.jpeg";
import outreach from "../assets/outreach.jpeg";

/* =====================================================
   HERO PHOTOS
   Put real photos in the /public/images folder and
   replace null with the path, e.g. "/images/hero-1.jpg"
   ===================================================== */
const heroPhotos = {
  p1: pastor,
  p2: film,
  p3: pastorandmrs,
  p4: film2,
  p5: kwara2,
  p6: outreach,
};

/* ---------- animation helpers ---------- */
const ease = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const view = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.15 },
};

function WordReveal({ text, highlight = [], delay = 0 }) {
  return (
    <>
      {text.split(" ").map((word, i) => {
        const clean = word.replace(/[.,]/g, "");
        return (
          <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-1 align-bottom">
            <motion.span
              className={`inline-block ${highlight.includes(clean) ? "text-flame" : ""}`}
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: delay + i * 0.1, ease }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </>
  );
}

function SectionHeading({ eyebrow, title, light = false, align = "center" }) {
  return (
    <motion.div variants={reveal} className={align === "center" ? "text-center" : "text-left"}>
      <span
        className={`inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] ${
          light ? "bg-white/10 text-gold" : "bg-flame/10 text-flame"
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-4 text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
    </motion.div>
  );
}

/* ---------- capsule (pill) frame: photo or colored placeholder ---------- */
const capsuleColors = {
  gold: "bg-gold text-navy",
  flame: "bg-flame text-white",
  sky: "bg-sky text-navy",
  navy: "bg-navy text-flame",
};

function Capsule({ src, color = "gold", icon, className = "", delay = 0, floatDuration = 5 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 90 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay, ease }}
      className={className}
    >
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: floatDuration, repeat: Infinity, ease: "easeInOut" }}
        className={`relative h-full w-full overflow-hidden rounded-full shadow-xl shadow-navy/10 ${capsuleColors[color]}`}
      >
        {src ? (
          <img src={src} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-4xl opacity-90 md:text-5xl">
            {icon}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

/* ---------- floating dots ---------- */
const dots = [
  { c: "bg-flame", s: 22, top: "22%", left: "47%", d: 4 },
  { c: "bg-green-500", s: 16, top: "46%", left: "50%", d: 5 },
  { c: "bg-cyan-500", s: 12, top: "58%", left: "2%", d: 6 },
  { c: "bg-red-500", s: 14, top: "88%", left: "55%", d: 4.5 },
  { c: "bg-gold", s: 28, top: "14%", left: "90%", d: 5.5 },
  { c: "bg-flame", s: 12, top: "82%", left: "92%", d: 3.8 },
];

/* ---------- placeholder data (replace with real church details) ---------- */
const upcomingPrograms = [
  { title: "Sunday Worship Service", date: "Every Sunday", time: "8:00 AM", venue: "Church Auditorium", tint: "bg-gold/25" },
  { title: "Midweek Bible Study", date: "Every Wednesday", time: "5:00 PM", venue: "Church Auditorium", tint: "bg-sky/60" },
  { title: "Evangelism Outreach", date: "Date to be announced", time: "TBA", venue: "Within the community", tint: "bg-blush" },
];

const ministries = [
  {
    icon: <FaHandHoldingHeart />,
    title: "Elderly Support Program",
    text: "Caring for the aged among us with visits, provisions and prayer, because every life matters to God.",
    color: "gold",
  },
  {
    icon: <FaTheaterMasks />,
    title: "Drama Ministry",
    text: "Telling the gospel story through drama, touching hearts and drawing people to Christ.",
    color: "flame",
  },
  {
    icon: <FaPrayingHands />,
    title: "Prayer & Evangelism",
    text: "Standing in the gap and reaching the lost, in obedience to the call of Jude 1:23.",
    color: "sky",
  },
];

const pillars = [
  { icon: <FaFire />, title: "Evangelism", text: "Reaching the lost with urgency and love.", color: "flame" },
  { icon: <FaHandHoldingHeart />, title: "Compassion", text: "Caring for the vulnerable among us.", color: "gold" },
  { icon: <FaBookOpen />, title: "The Word", text: "Building lives on the truth of Scripture.", color: "sky" },
];

const galleryCapsules = [
  { color: "gold", icon: <FaChurch />, offset: "" },
  { color: "navy", icon: <FaPrayingHands />, offset: "md:mt-12" },
  { color: "sky", icon: <FaHandHoldingHeart />, offset: "" },
  { color: "flame", icon: <FaTheaterMasks />, offset: "md:mt-12" },
];

const socials = [
  { icon: <FaFacebookF />, label: "Facebook", href: "#" },
  { icon: <FaInstagram />, label: "Instagram", href: "#" },
  { icon: <FaYoutube />, label: "YouTube", href: "#" },
  { icon: <FaWhatsapp />, label: "WhatsApp", href: "#" },
];

const bannerPhrase = "Snatch others from the fire and save them  •  Jude 1:23a  •  ";

/* ---------- page ---------- */
export default function Home() {
  return (
    <main>
      {/* ================= HERO ================= */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-cream">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blush blur-3xl" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-sky/60 blur-3xl" />

        {/* floating dots */}
        {dots.map((d, i) => (
          <motion.span
            key={i}
            className={`pointer-events-none absolute z-0 hidden rounded-full sm:block ${d.c}`}
            style={{ width: d.s, height: d.s, top: d.top, left: d.left }}
            animate={{ y: [0, -18, 0], x: [0, 8, 0] }}
            transition={{ duration: d.d, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-5 pb-16 pt-32 lg:grid-cols-2 lg:pt-28">
          {/* LEFT: text */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white sm:text-xs"
            >
              <FaFire className="text-flame" /> Work For Christ Evangelical Ministries Intl
            </motion.span>

            <h1 className="mt-7 text-5xl font-extrabold leading-[1.03] tracking-tight text-navy sm:text-6xl lg:text-7xl">
              <WordReveal text="Snatch others from the fire and save them." highlight={["fire"]} delay={0.3} />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3 }}
              className="mt-6 max-w-lg text-lg leading-relaxed text-navy/70"
            >
              A Christ-centred family in Kwara State reaching the lost, caring for the vulnerable
              and strengthening faith through the Word of God.
              <span className="mt-3 block text-sm font-bold uppercase tracking-[0.25em] text-flame">
                Jude 1:23a
              </span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.6 }}
              className="mt-9 flex flex-col gap-4 sm:flex-row"
            >
              <Link
                to="/join-us"
                className="group inline-flex items-center justify-center gap-3 rounded-lg bg-flame px-8 py-4 text-base font-semibold text-white shadow-lg shadow-flame/30 transition hover:-translate-y-1 hover:bg-flame-dark"
              >
                Join Us
                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/programs"
                className="inline-flex items-center justify-center rounded-lg border-2 border-navy px-8 py-4 text-base font-semibold text-navy transition hover:-translate-y-1 hover:bg-navy hover:text-white"
              >
                Upcoming Programs
              </Link>
            </motion.div>
          </div>

          {/* RIGHT: capsule cluster */}
          <div className="mx-auto grid w-full max-w-md grid-cols-3 items-start gap-3 sm:max-w-lg sm:gap-4 lg:max-w-none">
            <div className="mt-14 flex flex-col gap-3 sm:mt-20 sm:gap-4">
              <Capsule src={heroPhotos.p1} color="gold" icon={<FaPrayingHands />} delay={0.3} floatDuration={5}
                className="h-56 sm:h-72 lg:h-80" />
              <Capsule src={heroPhotos.p2} color="navy" icon={<FaFire />} delay={0.6} floatDuration={6}
                className="h-32 sm:h-44 lg:h-52" />
            </div>

            <div className="flex flex-col gap-3 sm:gap-4">
              <Capsule src={heroPhotos.p3} color="flame" icon={<FaChurch />} delay={0.45} floatDuration={5.5}
                className="h-64 sm:h-80 lg:h-96" />
              <Capsule src={heroPhotos.p4} color="sky" icon={<FaBookOpen />} delay={0.75} floatDuration={4.5}
                className="h-28 sm:h-40 lg:h-44" />
            </div>

            <div className="mt-24 flex flex-col gap-3 sm:mt-32 sm:gap-4">
              <Capsule src={heroPhotos.p5} color="sky" icon={<FaHandHoldingHeart />} delay={0.6} floatDuration={6.5}
                className="h-52 sm:h-64 lg:h-72" />
              <Capsule src={heroPhotos.p6} color="gold" icon={<FaTheaterMasks />} delay={0.9} floatDuration={5}
                className="h-28 sm:h-40 lg:h-48" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= SCRIPTURE BANNER ================= */}
      <div className="relative z-10 overflow-hidden bg-navy py-3.5 text-white">
        <div className="flex w-max animate-marquee whitespace-nowrap font-serif text-base italic md:text-lg">
          {[0, 1].map((i) => (
            <span key={i} className="pr-8 text-gold">
              {bannerPhrase.repeat(6)}
            </span>
          ))}
        </div>
      </div>

      {/* ================= ANNOUNCEMENTS ================= */}
      <Announcement />

      {/* ================= ABOUT ================= */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <motion.div variants={stagger} {...view} className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Who We Are"
              title="A Ministry with a Burning Heart for Souls"
              align="left"
            />
            <motion.p variants={reveal} className="mt-6 text-lg leading-relaxed text-navy/70">
              Work For Christ Evangelical Ministries Intl is a Christ-centred ministry in Kwara
              State, committed to reaching the lost, caring for the vulnerable and building lives
              on the Word of God. Wherever you are on your journey, there is a place for you here.
            </motion.p>

            <div className="mt-8 space-y-5">
              {pillars.map((p) => (
                <motion.div key={p.title} variants={reveal} className="flex items-center gap-5">
                  <span
                    className={`flex h-16 w-11 shrink-0 items-center justify-center rounded-full text-lg ${capsuleColors[p.color]}`}
                  >
                    {p.icon}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{p.title}</h3>
                    <p className="text-sm text-navy/60">{p.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div variants={reveal} className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <motion.div
              className="absolute -right-3 -top-3 h-24 w-24 rounded-full bg-gold md:-right-5 md:-top-5"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -bottom-3 -left-3 h-14 w-14 rounded-full bg-flame md:-bottom-5 md:-left-5"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="relative overflow-hidden rounded-[2.5rem] bg-navy p-9 text-white shadow-2xl md:p-14">
              <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-flame/30 blur-3xl" />
              <FaQuoteLeft className="relative text-4xl text-flame" />
              <p className="relative mt-6 font-serif text-2xl italic leading-relaxed md:text-3xl">
                Snatch others from the fire and save them.
              </p>
              <p className="relative mt-6 text-sm font-bold uppercase tracking-[0.3em] text-gold">
                Jude 1:23a
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ================= PROGRAMS ================= */}
      <section className="bg-white py-20 md:py-28">
        <motion.div variants={stagger} {...view} className="mx-auto max-w-6xl px-5">
          <SectionHeading eyebrow="Join Us" title="Upcoming Programs" />

          <div className="mt-14 grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            {upcomingPrograms.map((p) => (
              <motion.div
                key={p.title}
                variants={reveal}
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`group rounded-[2rem] p-8 transition-shadow hover:shadow-2xl hover:shadow-navy/10 md:last:col-span-2 lg:last:col-span-1 ${p.tint}`}
              >
                <span className="flex h-16 w-11 items-center justify-center rounded-full bg-navy text-flame transition-colors group-hover:bg-flame group-hover:text-white">
                  <FaCalendarAlt />
                </span>
                <h3 className="mt-6 text-2xl font-bold">{p.title}</h3>
                <ul className="mt-5 space-y-3 text-sm font-medium text-navy/80">
                  <li className="flex items-center gap-3">
                    <FaCalendarAlt className="shrink-0 text-flame" /> {p.date}
                  </li>
                  <li className="flex items-center gap-3">
                    <FaClock className="shrink-0 text-flame" /> {p.time}
                  </li>
                  <li className="flex items-center gap-3">
                    <FaMapMarkerAlt className="shrink-0 text-flame" /> {p.venue}
                  </li>
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div variants={reveal} className="mt-12 text-center">
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 font-bold text-flame transition-all hover:gap-4 hover:text-flame-dark"
            >
              View all programs <FaArrowRight />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ================= MINISTRIES ================= */}
      <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
        <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-flame/20 blur-3xl" />
        <div className="absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

        <motion.div variants={stagger} {...view} className="relative mx-auto max-w-6xl px-5">
          <SectionHeading eyebrow="What We Do" title="Our Ministries" light />

          <div className="mt-16 grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            {ministries.map((m) => (
              <motion.div
                key={m.title}
                variants={reveal}
                whileHover={{ y: -8 }}
                className="group rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center backdrop-blur transition-colors hover:border-flame/60 hover:bg-white/10 md:last:col-span-2 lg:last:col-span-1"
              >
                <span
                  className={`mx-auto flex h-24 w-16 items-center justify-center rounded-full text-2xl transition-transform duration-500 group-hover:-translate-y-2 ${capsuleColors[m.color]}`}
                >
                  {m.icon}
                </span>
                <h3 className="mt-6 text-2xl font-bold">{m.title}</h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/70">{m.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ================= GALLERY PREVIEW ================= */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <motion.div variants={stagger} {...view}>
          <SectionHeading eyebrow="Memories" title="From Our Gallery" />
          <motion.p variants={reveal} className="mx-auto mt-5 max-w-xl text-center text-navy/60">
            Moments from programs and outreaches the Lord has helped us hold.
          </motion.p>

          {/* Placeholder capsules: later replaced with images fetched from the backend */}
          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {galleryCapsules.map((g, i) => (
              <motion.div
                key={i}
                variants={reveal}
                whileHover={{ y: -10 }}
                className={`group relative h-72 overflow-hidden rounded-full md:h-96 ${capsuleColors[g.color]} ${g.offset}`}
              >
                <div className="flex h-full w-full items-center justify-center text-5xl opacity-80 transition-transform duration-700 group-hover:scale-125">
                  {g.icon}
                </div>
                <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-navy-deep/70 to-transparent pb-8 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="text-sm font-bold text-white">Program Photo</span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={reveal} className="mt-14 text-center">
            <Link
              to="/gallery"
              className="inline-block rounded-lg bg-navy px-10 py-4 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-flame"
            >
              View Full Gallery
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ================= SOCIAL CTA ================= */}
      <section className="px-5 pb-20 md:pb-28">
        <motion.div
          variants={stagger}
          {...view}
          className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-flame px-6 py-16 text-center text-white md:py-20"
        >
          <motion.div
            className="absolute -right-16 -top-16 text-[16rem] text-white/10 md:text-[20rem]"
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          >
            <FaFire />
          </motion.div>
          <motion.span
            className="absolute bottom-8 left-8 h-8 w-8 rounded-full bg-gold"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative mx-auto max-w-3xl">
            <motion.h2
              variants={reveal}
              className="text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl"
            >
              Stay Connected With Us
            </motion.h2>
            <motion.p variants={reveal} className="mt-4 text-white/90">
              Follow and join us on our social media pages for updates, programs and encouragement.
            </motion.p>

            <motion.div variants={reveal} className="mt-10 flex flex-wrap justify-center gap-3 md:gap-4">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.08, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-3 rounded-full bg-navy px-6 py-3.5 text-sm font-bold shadow-lg transition-colors hover:bg-white hover:text-navy md:px-7"
                >
                  {s.icon} {s.label}
                </motion.a>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}