import { useEffect, useRef } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { DOCS } from "./data";
import { BookingProvider } from "./hooks/BookingContext";
import { HOME_SEO, docSeo, docLd } from "./seo";

import BookingModal from "./components/BookingModal";
import Departments from "./components/Departments";
import DoctorProfile from "./components/DoctorProfile";
import Doctors from "./components/Doctors";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Metrics from "./components/Metrics";
import MobileDock from "./components/MobileDock";
import Navbar from "./components/Navbar";
import Pharmacy from "./components/Pharmacy";
import Testimonials from "./components/Testimonials";

const SITE = (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/$/, "");

function setMeta(sel, attr, val) {
  const el = document.head.querySelector(sel);
  if (el) el.setAttribute(attr, val);
}

function applySeo(seo, ld) {
  document.title = seo.title;
  const url = SITE + seo.path;
  setMeta('meta[name="description"]', "content", seo.description);
  setMeta('link[rel="canonical"]', "href", url);
  setMeta('meta[property="og:title"]', "content", seo.title);
  setMeta('meta[property="og:description"]', "content", seo.description);
  setMeta('meta[property="og:url"]', "content", url);
  setMeta('meta[name="twitter:title"]', "content", seo.title);
  setMeta('meta[name="twitter:description"]', "content", seo.description);
  let s = document.getElementById("route-ld");
  if (!ld) return s && s.remove();
  if (!s) {
    s = document.createElement("script");
    s.id = "route-ld";
    s.type = "application/ld+json";
    document.head.appendChild(s);
  }
  s.textContent = JSON.stringify(ld);
}

export default function App() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  const m = pathname.match(/^\/doctors\/([^/]+)\/?$/);
  const profileIndex = m ? DOCS.findIndex((d) => d.id === m[1]) : -1;
  const isProfile = profileIndex >= 0;
  const isHome = pathname === "/";
  const wasProfile = useRef(false);

  /* Real, crawlable links: handle internal clicks client-side */
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
      const href = a.getAttribute("href");
      if (!href || href[0] !== "/" || href[1] === "/") return;
      e.preventDefault();
      navigate(href);
      if (href === "/") window.scrollTo(0, 0);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [navigate]);

  useEffect(() => {
    if (isProfile) {
      const d = DOCS[profileIndex];
      applySeo(docSeo(d), docLd(d, SITE));
      window.scrollTo(0, 0);
    } else {
      applySeo(HOME_SEO, null);
      const el = hash && document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView();
      else if (wasProfile.current) window.scrollTo(0, 0);
    }
    wasProfile.current = isProfile;
  }, [pathname, hash, isProfile, profileIndex]);

  if (!isHome && !isProfile) return <Navigate to="/" replace />;

  return (
    <BookingProvider>
      <div className="m700:pb-[84px]">
        <Navbar />

        <div id="home" hidden={isProfile}>
          <Hero />
          <Metrics />
          <Departments />
          <Doctors />
          <Pharmacy />
          <Gallery />
          <Testimonials />
          <Faq />
        </div>

        <main id="profile" hidden={!isProfile}>
          {isProfile && <DoctorProfile index={profileIndex} />}
        </main>

        <Footer />
        <MobileDock />
        <BookingModal />
      </div>
    </BookingProvider>
  );
}
