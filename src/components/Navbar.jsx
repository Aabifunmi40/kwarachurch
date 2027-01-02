import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/logo.jpeg"

const links = [
  { to: "/", label: "Home" },
  { to: "/our-story", label: "Our Story" },
  { to: "/vision-mission", label: "Vision & Mission" },
  { to: "/programs", label: "Programs" },
  { to: "/gallery", label: "Gallery" },
  { to: "/account", label: "Church Account" },
];

// Pastor's WhatsApp: 07060652306 in international format
const WHATSAPP_LINK = `https://wa.me/2347060652306?text=${encodeURIComponent(
  "Good day Pastor, I would like to join the church."
)}`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // close the menu if the screen becomes large (e.g. rotating a tablet)
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Only the home page starts transparent, so the navy text stays readable elsewhere
  const headerStyle = open
    ? "bg-cream py-3"
    : scrolled
    ? "bg-white/90 py-3 shadow-lg shadow-navy/5 backdrop-blur-md"
    : pathname === "/"
    ? "bg-transparent py-4 md:py-5"
    : "bg-white py-4 md:py-5";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${headerStyle}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5">
          <Link to="/" className="relative flex items-center gap-3">
            <img
              src={logo}
              alt="Work For Christ Evangelical Ministries logo"
              className="h-12 w-12 shrink-0 object-contain md:h-14 md:w-14"
            />
            <span className="whitespace-nowrap text-sm font-extrabold leading-tight tracking-tight text-navy md:text-base">
              WORK FOR CHRIST
              <span className="block text-[9px] font-semibold tracking-[0.2em] text-flame md:text-[10px]">
                EVANGELICAL MINISTRIES INTL
              </span>
            </span>
          </Link>

          {/* Desktop */}
          <nav className="hidden items-center gap-5 xl:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className="relative whitespace-nowrap py-1 text-[15px] font-medium text-navy transition-colors hover:text-flame"
              >
                {({ isActive }) => (
                  <>
                    <span className={isActive ? "text-flame" : ""}>{l.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-dot"
                        className="absolute -bottom-2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-flame"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            <span className="h-9 w-px bg-navy/70" />

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap rounded-lg bg-flame px-5 py-3 text-[15px] font-semibold text-white shadow-lg shadow-flame/30 transition hover:-translate-y-0.5 hover:bg-flame-dark"
            >
              Join Us
            </a>
          </nav>

          <button
            type="button"
            className="relative text-2xl text-navy xl:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        <motion.div
          style={{ scaleX: progress }}
          className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-flame"
        />
      </header>

      {/* Mobile + tablet menu: outside the header so it covers the whole screen */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto bg-cream xl:hidden"
          >
            <div className="flex min-h-full flex-col items-center justify-center gap-5 px-5 pb-10 pt-24">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                >
                  <NavLink
                    to={l.to}
                    end={l.to === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `text-3xl font-bold ${isActive ? "text-flame" : "text-navy"}`
                    }
                  >
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-3 rounded-lg bg-flame px-10 py-4 text-xl font-semibold text-white shadow-lg shadow-flame/30"
              >
                Join Us
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}