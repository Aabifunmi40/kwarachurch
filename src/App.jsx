import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Account from "./pages/Account";
import Gallery from "./pages/Gallery";
import Program from "./pages/Program";
import Admin from "./pages/Admin";
import AdminSignup from "./pages/AdminSignup";
import OurStory from "./pages/Ourstory";
import  VisionMission from "./pages/VisionMission";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const Page = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.4 }}
  >
    {children}
  </motion.div>
);

const Placeholder = ({ title }) => (
  <div className="flex min-h-[70vh] items-center justify-center pt-28 text-3xl font-bold text-navy">
    {title} (coming soon)
  </div>
);

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Page><Home /></Page>} />
        <Route path="/gallery" element={<Page><Gallery /></Page>} />
        <Route path="/join-us" element={<Page><Placeholder title="Join Us" /></Page>} />
        <Route path="/account" element={<Page><Account /></Page>} />
        <Route path="/programs" element={<Page><Program /></Page>} />
        <Route path="/programs/:id" element={<Page><Program /></Page>} />
        <Route path="/admin" element={<Page><Admin /></Page>} />
        <Route path="/admin/signup" element={<Page><AdminSignup /></Page>} />
        <Route path="/our-story" element={<Page><OurStory /></Page>} />
        <Route path="/vision-mission" element={<Page><VisionMission /></Page>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <AnimatedRoutes />
      <Footer />
    </BrowserRouter>
  );
}