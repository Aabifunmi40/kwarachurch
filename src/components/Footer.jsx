import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaFire,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaArrowUp,
} from "react-icons/fa";

const socials = [
  { icon: <FaFacebookF />, label: "Facebook", href: "#" },
  { icon: <FaInstagram />, label: "Instagram", href: "#" },
  { icon: <FaYoutube />, label: "YouTube", href: "#" },
  { icon: <FaWhatsapp />, label: "WhatsApp", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative bg-navy-deep text-white">
      <div className="h-1 bg-gradient-to-r from-navy via-flame to-navy" />

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-3">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-flame">
              <FaFire />
            </span>
            <h3 className="font-heading text-lg font-bold leading-tight">
              Work For Christ
              <span className="block text-xs font-normal tracking-[0.2em] text-flame">
                EVANGELICAL MINISTRIES INTL
              </span>
            </h3>
          </div>
          <p className="mt-5 font-heading text-lg italic text-white/80">
            "Snatch others from the fire and save them."
          </p>
          <p className="mt-1 text-xs font-bold uppercase tracking-widest text-flame">
            Jude 1:23a
          </p>
        </div>

        <div>
          <h4 className="font-heading text-xl font-bold text-flame">Quick Links</h4>
          <ul className="mt-5 space-y-3 text-sm text-white/80">
            {[
              ["/programs", "Programs"],
              ["/gallery", "Gallery"],
              ["/join-us", "Join Us"],
              ["/account", "Church Account"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link
                  to={to}
                  className="inline-block transition-transform hover:translate-x-2 hover:text-flame"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-xl font-bold text-flame">Follow Us</h4>
          <div className="mt-5 flex gap-3">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                whileHover={{ y: -5, scale: 1.1 }}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-lg transition-colors hover:bg-flame"
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
          <p className="mt-6 text-sm text-white/70">Kwara State, Nigeria</p>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Work For Christ Evangelical Ministries Intl. All rights
        reserved.
      </div>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className="absolute -top-6 right-6 flex h-12 w-12 items-center justify-center rounded-full bg-flame text-white shadow-lg transition hover:-translate-y-1 hover:bg-flame-dark"
      >
        <FaArrowUp />
      </button>
    </footer>
  );
}