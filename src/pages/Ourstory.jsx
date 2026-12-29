import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { FaFire, FaTheaterMasks, FaHandsHelping, FaPray } from "react-icons/fa";
import pastorandmrs from "../assets/pastorandmrs.jpeg";
import pastor from "../assets/pastor.jpeg";
import logo from "../assets/logo.jpeg";

// position says which part of each photo stays inside the circle
const photos = [
  { src: pastor, alt: "The founder of the ministry", position: "object-[90%_50%]" },
  { src: pastorandmrs, alt: "The founder of the ministry and his wife", position: "object-top" },
];

const chapters = [
  {
    year: "1994",
    title: "When I met Jesus",
    text: [
      "I was living a normal churchgoer’s life until Thursday, 22 September 1994, when I met Jesus. I gave my life to Christ, became a new person and began to live a Christian life. I served in my church, with no thought of ever starting a ministry.",
    ],
  },
  {
    year: "1997",
    title: "The secret place",
    text: [
      "In October 1997, challenges led me into the secret place of God’s presence. I spent days praying at Omu-Aran, Irepodun, Kwara State, and often went to the Mountain of Redemption. That November, I received a clear message about the ministry.",
    ],
  },
  {
    year: "1998",
    title: "The name and the motto",
    text: [
      "The name came in March 1998. In November 1998, while I was in Kaduna, God led me to Jude 23, “save others by snatching them from the fire” (NIV). He told me, “This is the motto of your ministry.”",
    ],
  },
  {
    year: "2003 to 2005",
    title: "The journey",
    text: [
      "My journey took me to Abuja and Lagos, and I returned to Abuja with my wife in 2003. The burden for ministry grew heavy, and in 2005 we left Abuja for Ijagbo in Ibolo land.",
      "There I asked to join an evangelist’s ministry, but he told me that with the vision I carried, I could not stay under anyone. He encouraged me to pray with my wife and start.",
    ],
  },
  {
    year: "30 September 2006",
    title: "The ministry is inaugurated",
    text: [
      "After 24 hours in God’s presence, Work For Christ Evangelical Ministries Int’l was inaugurated on 30 September 2006.",
    ],
  },
];

const ministries = [
  {
    icon: FaTheaterMasks,
    name: "Drama and crusades",
    text: "Since then, we have carried the gospel through drama ministrations and crusades to many towns in Nigeria and beyond.",
  },
  {
    icon: FaHandsHelping,
    name: "Work For Christ Welfare Foundation",
    text: "Serving widows, orphans, missionaries and the needy.",
  },
  {
    icon: FaPray,
    name: "Victorious Intercessory Priority (VIP)",
    text: "Part of the ministry’s work.",
  },
];

const colors = [
  "bg-[#F97316] text-[#0B2253]",
  "bg-[#FFF4E6] text-[#0B2253]",
  "bg-[#7DD3FC] text-[#0B2253]",
  "bg-[#FACC15] text-[#0B2253]",
  "bg-[#1E40AF] text-white",
];

// The front card is the one being read; the next ones wait behind it in a stack
function cardStyle(distance) {
  const read = distance < 0; // cards already read slide away to the left
  return {
    left: read ? "-55%" : `${29 + distance * 4}%`,
    top: read ? "52%" : `${52 - distance * 3.5}%`,
    width: "42%",
    zIndex: 10 - distance,
    transform: `translateY(-50%) rotate(${read ? -18 : distance * 4}deg)`,
    opacity: read ? 0 : 1,
    pointerEvents: read ? "none" : "auto",
  };
}

function CardStack() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const current = chapters[active];
  const last = chapters.length - 1;

  // Plays once: each card waits long enough to read its note, then stops at the end
  useEffect(() => {
    if (!playing) return;
    if (active === last) {
      setPlaying(false);
      return;
    }
    const words = current.text.join(" ").split(" ").length;
    const timer = setTimeout(() => setActive(active + 1), Math.max(6000, words * 400));
    return () => clearTimeout(timer);
  }, [playing, active, current, last]);

  const select = (i) => {
    setPlaying(false);
    setActive(i);
  };

  const togglePlay = () => {
    if (!playing && active === last) setActive(0);
    setPlaying(!playing);
  };

  const button =
    "rounded-full border-2 border-[#0B2253] px-6 py-2 font-semibold text-[#0B2253] hover:bg-[#0B2253] hover:text-white disabled:opacity-30";

  return (
    <section className="bg-slate-200 px-4 py-10">
      <div className="relative mx-auto aspect-[4/3] max-w-xl overflow-hidden">
        {chapters.map((c, i) => (
          <button
            key={c.title}
            onClick={() => select(i)}
            aria-label={`Read: ${c.title}`}
            className={`absolute aspect-[3/4] shadow-xl ${
              reduce ? "" : "transition-all duration-700 ease-in-out"
            }`}
            style={{ ...cardStyle(i - active), containerType: "inline-size" }}
          >
            <span
              className={`flex h-full flex-col justify-between text-left ${colors[i]}`}
              style={{ padding: "8cqw" }}
            >
              <span className="font-semibold" style={{ fontSize: "10cqw" }}>
                {c.year}
              </span>
              <span className="font-extrabold leading-tight" style={{ fontSize: "14cqw" }}>
                {c.title}
              </span>
            </span>
          </button>
        ))}
      </div>

      <article aria-live="polite" className="mx-auto min-h-[15rem] max-w-2xl text-center">
        <p className="font-semibold text-orange-700">{current.year}</p>
        <h2 className="mt-1 text-2xl font-bold text-[#0B2253] md:text-3xl">{current.title}</h2>
        {current.text.map((p) => (
          <p key={p} className="mt-4 leading-8">
            {p}
          </p>
        ))}
      </article>

      <div className="mt-6 flex justify-center gap-4">
        <button className={button} onClick={() => select(active - 1)} disabled={active === 0}>
          Previous
        </button>
        <button className={button} onClick={togglePlay}>
          {playing ? "Pause" : "Play story"}
        </button>
        <button className={button} onClick={() => select(active + 1)} disabled={active === last}>
          Next
        </button>
      </div>
    </section>
  );
}

const stackColors = [
  "bg-[#0B2253] text-white",
  "bg-[#F97316] text-[#0B2253]",
  "bg-[#FFF4E6] text-[#0B2253]",
];

export default function OurStory() {
  return (
    <main className="overflow-x-clip bg-white text-slate-700">
      <header className="px-6 pb-20 pt-36 text-center">
        <div className="relative mx-auto mb-12 max-w-4xl overflow-hidden rounded-[2rem] shadow-xl">
          {/* blurred church logo filling the background */}
          <img
            src={logo}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full scale-110 object-cover blur-sm"
          />

          {/* glass surface holding the two photos */}
          <div className="relative m-6 flex flex-col items-center justify-center gap-10 rounded-3xl border border-white/50 bg-white/20 px-4 py-12 shadow-2xl backdrop-blur-sm md:m-12 md:flex-row">
            {photos.map(({ src, alt, position }) => (
              <img
                key={src}
                src={src}
                alt={alt}
                className={`aspect-square w-52 rounded-full border-4 border-white object-cover shadow-2xl md:w-64 ${position}`}
              />
            ))}
          </div>
        </div>

        <h1 className="text-5xl font-extrabold tracking-tight text-navy md:text-7xl">
          Our story
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed">
          How Work For Christ Evangelical Ministries Int’l began, in the founder’s words.
        </p>
        <div className="mx-auto mt-10 inline-flex items-center gap-4 rounded-full bg-navy py-3 pl-3 pr-8 text-left text-white">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-flame text-xl">
            <FaFire />
          </span>
          <span className="font-semibold">Inaugurated 30 September 2006</span>
        </div>
      </header>

      <CardStack />

      <section className="bg-flame px-6 py-16 text-center text-navy">
        <blockquote className="mx-auto max-w-3xl text-3xl font-extrabold md:text-5xl">
          “Snatch others from the fire and save them”
          <footer className="mt-4 text-lg font-semibold">Jude 1:23a</footer>
        </blockquote>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold text-[#0B2253] md:text-4xl">
          God has been faithful
        </h2>
        <div className="mt-12">
          {ministries.map(({ icon: Icon, name, text }, i) => (
            <article
              key={name}
              // each card sticks a little lower than the one before, so their tops stay visible
              style={{ top: `${6.5 + i * 1.5}rem` }}
              className={`sticky mb-24 flex min-h-[18rem] flex-col items-center justify-center rounded-[2rem] px-8 py-10 text-center shadow-[0_-8px_30px_rgba(11,34,83,0.18)] last:mb-0 ${stackColors[i]}`}
            >
              <Icon className="text-5xl" />
              <h3 className="mt-5 text-2xl font-bold md:text-3xl">{name}</h3>
              <p className="mt-4 max-w-md text-lg leading-8">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}