import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  FaFire,
  FaUniversity,
  FaRegCopy,
  FaCheck,
  FaHandHoldingHeart,
  FaTheaterMasks,
  FaPrayingHands,
} from "react-icons/fa";

const ease = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const account = {
  bank: "Ecobank",
  number: "2770078808",
  name: "Work For Christ Evangelical Ministries International",
};

const supports = [
  {
    icon: <FaPrayingHands />,
    title: "Evangelism & Outreach",
    text: "Taking the gospel beyond the church walls, reaching the lost with love and urgency so that others are snatched from the fire and saved.",
    card: "bg-flame text-white",
    capsule: "bg-white/20 text-white",
    tag: "text-white/80",
  },
  {
    icon: <FaTheaterMasks />,
    title: "Drama Ministry",
    text: "Telling the gospel story through drama, touching hearts and drawing people to Christ in a way words alone cannot.",
    card: "bg-sky text-navy",
    capsule: "bg-navy text-sky",
    tag: "text-navy/70",
  },
  {
    icon: <FaHandHoldingHeart />,
    title: "Elderly Support Program",
    text: "Caring for the aged among us with visits, provisions and prayer, because every life matters to God.",
    card: "bg-gold text-navy",
    capsule: "bg-navy text-gold",
    tag: "text-navy/70",
  },
];

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={copy}
      className={`inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition ${
        copied
          ? "bg-green-500 text-white"
          : "bg-flame text-white shadow-lg shadow-flame/30 hover:-translate-y-0.5 hover:bg-flame-dark"
      }`}
    >
      {copied ? <FaCheck /> : <FaRegCopy />}
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

/* One card in the falling stack */
function StackCard({ item, i, total, progress }) {
  // earlier cards shrink a little as the next ones land on top of them
  const targetScale = 1 - (total - 1 - i) * 0.05;
  const scale = useTransform(progress, [i / total, 1], [1, targetScale]);

  return (
    <div
      className="sticky"
      style={{
        top: `calc(6rem + ${i * 1.6}rem)`,
        marginBottom: i === total - 1 ? 0 : "38vh",
      }}
    >
      <motion.div
        style={{ scale }}
        initial={{ opacity: 0, y: 120, rotate: i % 2 === 0 ? -4 : 4 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease }}
        className={`relative origin-top overflow-hidden rounded-[2.5rem] p-8 shadow-2xl shadow-navy/20 md:p-12 ${item.card}`}
      >
        {/* big faded number */}
        <span className="pointer-events-none absolute -right-2 -top-6 text-[9rem] font-extrabold leading-none opacity-10 md:text-[12rem]">
          0{i + 1}
        </span>

        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
          <span
            className={`flex h-28 w-20 shrink-0 items-center justify-center rounded-full text-3xl md:h-36 md:w-24 md:text-4xl ${item.capsule}`}
          >
            {item.icon}
          </span>

          <div>
            <p className={`text-xs font-bold uppercase tracking-[0.25em] ${item.tag}`}>
              Your giving supports
            </p>
            <h3 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">
              {item.title}
            </h3>
            <p className="mt-3 max-w-xl text-base leading-relaxed opacity-90 md:text-lg">
              {item.text}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Account() {
  const stackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start 110px", "end end"],
  });

  return (
    <main className="relative min-h-screen overflow-hidden bg-cream pb-24 pt-32 md:pt-36">
      <div className="absolute -left-40 top-24 h-96 w-96 rounded-full bg-blush blur-3xl" />
      <div className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-sky/60 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-5">
        {/* heading + account card */}
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.div variants={reveal} className="text-center">
            <span className="inline-block rounded-full bg-flame/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-flame">
              Giving & Support
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-navy md:text-5xl lg:text-6xl">
              Partner With Us In <span className="text-flame">The Work</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-navy/70">
              Your giving helps us snatch others from the fire, care for the vulnerable and keep
              the work of the ministry going. Thank you for your generosity.
            </p>
          </motion.div>

          <motion.div
            variants={reveal}
            className="relative mt-12 overflow-hidden rounded-[2.5rem] bg-navy p-7 text-white shadow-2xl shadow-navy/20 md:p-12"
          >
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-flame/30 blur-3xl" />
            <motion.div
              className="absolute -bottom-10 -right-6 text-[9rem] text-white/5"
              animate={{ rotate: [0, 6, 0, -6, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            >
              <FaFire />
            </motion.div>

            <div className="relative">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-flame text-xl">
                  <FaUniversity />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Bank</p>
                  <p className="text-2xl font-bold">{account.bank}</p>
                </div>
              </div>

              <div className="my-8 h-px bg-white/15" />

              <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
                Account Number
              </p>
              <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-4xl font-extrabold tracking-[0.12em] md:text-5xl">
                  {account.number}
                </p>
                <CopyButton text={account.number} />
              </div>

              <p className="mt-8 text-xs font-bold uppercase tracking-[0.25em] text-gold">
                Account Name
              </p>
              <p className="mt-2 text-xl font-semibold leading-snug md:text-2xl">{account.name}</p>
            </div>
          </motion.div>
        </motion.div>

        {/* falling cards */}
        <div className="mt-20 text-center">
          <h2 className="text-2xl font-extrabold text-navy md:text-4xl">
            What Your Giving Supports
          </h2>
          <p className="mt-3 text-navy/60">Keep scrolling to see where your seed goes.</p>
        </div>

        <div ref={stackRef} className="mt-12">
          {supports.map((item, i) => (
            <StackCard
              key={item.title}
              item={item}
              i={i}
              total={supports.length}
              progress={scrollYProgress}
            />
          ))}
        </div>

        {/* scripture */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease }}
          className="relative z-10 mt-24 rounded-[2rem] bg-blush p-8 text-center md:p-10"
        >
          <p className="font-serif text-xl italic leading-relaxed text-navy md:text-2xl">
            "Every man according as he purposeth in his heart, so let him give; not grudgingly,
            or of necessity: for God loveth a cheerful giver."
          </p>
          <p className="mt-4 text-sm font-bold uppercase tracking-[0.3em] text-flame">
            2 Corinthians 9:7
          </p>
        </motion.div>
      </div>
    </main>
  );
}