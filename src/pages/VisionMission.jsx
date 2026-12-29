import { motion, MotionConfig } from "framer-motion";

const MISSION_POINTS = [
  ["To rescue", "Reach out to people who are perishing in sin and lead them to salvation through Jesus Christ."],
  ["To preach", "Proclaim the Gospel of salvation, repentance, holiness and the coming Kingdom of God."],
  ["To deliver", "Through prayer and the authority in the name of Jesus, minister to those under spiritual oppression and bondage."],
  ["To restore", "Bring hope to the hopeless, healing to broken lives and encouragement to the discouraged."],
  ["To disciple", "Establish new converts in the Word of God and nurture them into spiritual maturity."],
  ["To equip", "Raise, train and empower passionate evangelists, intercessors and kingdom ambassadors."],
  ["To multiply", "Mobilise believers to become effective soul winners, reaching families, communities, cities and nations with the Gospel."],
];

const VALUES = [
  "Love for lost souls", "Compassion for humanity", "Holiness and righteousness",
  "Passion for evangelism", "Commitment to prayer", "Integrity in ministry",
  "Faithfulness to God’s Word", "Excellence in Kingdom service",
];

const VERSES = [
  ["Jude 1:23", "Snatching souls from the fire"],
  ["Proverbs 24:11", "Delivering those being led away to death"],
  ["Mark 16:15", "Preaching the Gospel to every creature"],
  ["Daniel 12:3", "Turning many to righteousness"],
  ["Luke 19:10", "Jesus came to seek and save the lost"],
  ["Ezekiel 3:18", "The responsibility of warning the wicked"],
  ["Matthew 28:19–20", "The Great Commission"],
];

const IDENTITY = [
  ["Our passion", "Souls"],
  ["Our mission", "Rescue"],
  ["Our message", "Jesus Christ"],
  ["Our goal", "Eternal salvation"],
];

const VISION = "To raise a generation of passionate, Spirit-filled believers committed to rescuing perishing souls from the bondage of sin, darkness and eternal destruction through the preaching of the Gospel of Jesus Christ, fervent intercessory prayers, evangelism and discipleship, leading them into salvation, spiritual transformation and an everlasting relationship with God.";

const MISSION = "Our mission is to fulfil the Great Commission of our Lord Jesus Christ by reaching the lost, rescuing perishing souls from sin, satanic bondage and eternal destruction, and bringing them into the saving knowledge of Jesus Christ. Through passionate evangelism, fervent intercessory prayers, the preaching and teaching of God’s Word, deliverance, discipleship and compassionate Christian service, we are committed to snatching souls from the fire, restoring broken lives, raising spiritually mature believers and equipping faithful soul winners to extend the Kingdom of God throughout the nations.";

const Title = ({ children }) => (
  <h2 className={`text-center font-serif text-3xl font-bold md:text-5xl text-navy`}>
    {children}
  </h2>
);

// Each piece has one round tab that locks into its neighbour
function Piece({ title, color, tab, className = "", children }) {
  return (
    <section className={`relative p-7 text-white md:p-14 ${className}`} style={{ background: color }}>
      <h2 className="font-serif text-4xl font-bold">{title}</h2>
      <div className="mt-5 space-y-4 leading-relaxed">{children}</div>
      <span aria-hidden="true" className={`absolute z-10 hidden h-16 w-16 rounded-full md:block ${tab}`} style={{ background: color }} />
    </section>
  );
}

// Background decoration: loose puzzle pieces and tilted blocks
function Jigsaw({ className, color }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute h-24 w-24 ${className}`}>
      <span className="absolute inset-0 rounded-md" style={{ background: color }} />
      <span className="absolute -right-5 top-7 h-10 w-10 rounded-full" style={{ background: color }} />
      <span className="absolute -bottom-5 left-7 h-10 w-10 rounded-full" style={{ background: color }} />
    </div>
  );
}

const Block = ({ className }) => (
  <div aria-hidden="true" className={`pointer-events-none absolute rounded-2xl bg-gradient-to-br from-[#FFB52E] to-[#D9430F] shadow-2xl ${className}`} />
);

export default function VisionMission() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-hidden bg-cream text-navy">
        <div className="relative overflow-hidden bg-[#F59300]">
          <Jigsaw color="#8B0000" className="-right-4 top-20 rotate-6 opacity-90" />
          <Jigsaw color="#E4471B" className="-left-10 top-1/3 -rotate-12" />
          <Jigsaw color="#E4471B" className="-right-6 top-1/2 rotate-12" />
          <Jigsaw color="#C9330F" className="-bottom-6 right-1/4 -rotate-6" />
          <Block className="-left-8 top-28 h-32 w-32 rotate-45" />
          <Block className="-bottom-8 left-10 h-28 w-28 rotate-12" />
          <Block className="-right-10 bottom-32 h-36 w-36 -rotate-[30deg]" />

        <header className="relative px-6 pb-16 pt-36 text-center text-white">
          <h1 className="font-serif text-4xl font-bold md:text-6xl">Our vision and mission</h1>
          <p className="mx-auto mt-5 max-w-2xl font-serif text-xl italic">
            “Snatch others from the fire and save them” (Jude 1:23a)
          </p>
        </header>

        <div className="relative px-4 pb-28 md:px-20">
          <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl shadow-2xl md:grid-cols-2">
            <Piece title="Vision" color="#7A0C0C" tab="right-0 top-1/3 translate-x-1/2">
              <p>{VISION}</p>
            </Piece>
            <Piece title="Mission" color="#B3160F" tab="bottom-0 left-1/2 translate-y-1/2">
              <p className="text-sm leading-relaxed">{MISSION}</p>
            </Piece>
            <Piece title="Mandate" color="#C75000" tab="left-1/2 top-0 -translate-y-1/2" className="order-last md:order-none">
              <p className="text-xl">
                We are called to rescue the perishing, reach the unreached, restore the broken, deliver the
                oppressed and prepare souls for the eternal Kingdom of God.
              </p>
            </Piece>
            <Piece title="Declaration" color="#C9330F" tab="left-0 top-2/3 -translate-x-1/2">
              <p className="font-serif text-xl italic">
                “We are a people sent by God to rescue souls from darkness and bring them into the marvellous light of Christ.”
              </p>
              <p>
                We shall not watch souls perish when we have the Gospel to preach. We shall go after the lost,
                pull them out of the fire, lead them to Jesus Christ and establish them in the faith. By the
                power of the Holy Spirit, we shall be a generation of soul winners until the return of our
                Lord Jesus Christ.
              </p>
              <p>
                We shall preach without compromise, pray without ceasing, love without discrimination and
                pursue the salvation of souls with unwavering passion.
              </p>
            </Piece>
          </div>
        </div>
        </div>

        <section className="mx-auto max-w-3xl px-5 py-20">
          <Title>Our seven-fold mission</Title>
          <ol className="relative mt-12 space-y-6 before:absolute before:bottom-6 before:left-6 before:top-6 before:w-0.5 before:bg-flame/40">
            {MISSION_POINTS.map(([title, text], i) => (
              <motion.li key={title} className="relative flex gap-5"
                initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-flame text-lg font-bold text-white ring-8 ring-cream">
                  {i + 1}
                </span>
                <div className="flex-1 rounded-2xl bg-white p-5 shadow-md">
                  <h3 className="font-serif text-xl font-bold">{title}</h3>
                  <p className="mt-1 leading-relaxed text-navy/75">{text}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </section>

        <section className="bg-white px-5 py-20">
          <Title>Our core values</Title>
          <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
            {VALUES.map((v) => (
              <li key={v} className="rounded-full border-2 border-navy/15 px-6 py-3 font-semibold">{v}</li>
            ))}
          </ul>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-20">
          <Title>Supporting Bible verses</Title>
          <dl className="mt-10 flex flex-wrap justify-center gap-4">
            {VERSES.map(([ref, note]) => (
              <div key={ref} className="w-full rounded-2xl bg-white p-5 shadow-md sm:w-64">
                <dt className="font-serif text-xl font-bold text-flame">{ref}</dt>
                <dd className="mt-2">{note}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="bg-[#7A0C0C] px-5 py-16 text-center text-white">
          <h2 className="font-serif text-3xl font-bold md:text-5xl">A generation of soul rescuers</h2>
          <dl className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-6 md:grid-cols-4">
            {IDENTITY.map(([label, value]) => (
              <div key={label}>
                <dt className="text-white/75">{label}</dt>
                <dd className="mt-1 font-serif text-2xl font-bold text-[#FFC457]">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </MotionConfig>
  );
}