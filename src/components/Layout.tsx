import { useEffect, useState, useCallback } from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  ThermometerSun,
  Menu,
  X,
  ArrowUp,
} from "lucide-react";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
];

const FOOTER_SERVICES = [
  { label: "Air Conditioning", to: "/services/ac" },
  { label: "Heating", to: "/services/heating" },
  { label: "Indoor Air Quality", to: "/services/airquality" },
  { label: "Maintenance Plans", to: "/services/maintenance" },
  { label: "Smart Thermostats", to: "/services/smart" },
];

/* ─── Scroll Progress Bar ─── */
function ScrollProgress() {
  const { pathname } = useLocation();
  const [width, setWidth] = useState(0);

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    setWidth(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
  }, []);

  useEffect(() => {
    setWidth(0);
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return <div className="scroll-progress" style={{ width: `${width}%` }} />;
}

/* ─── Navbar ─── */
function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(true);

  useEffect(() => {
    const fn = () => setTop(window.scrollY < 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const fn = () => setOpen(false);
    document.addEventListener("click", fn);
    return () => document.removeEventListener("click", fn);
  }, [open]);

  const isActive = (to: string) => {
    if (to === "/") return pathname === "/";
    return pathname === to || pathname.startsWith(to + "/");
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        top && !open
          ? "bg-transparent"
          : "border-b border-zinc-200/60 bg-[#fafaf9]/95 backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-80">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900">
            <ThermometerSun className="h-4 w-4 text-white" />
          </div>
          <span className="text-[15px] font-bold tracking-tight">Instant Air</span>
        </Link>

        <div className="hidden items-center gap-0.5 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={`nav-link ${isActive(n.to) ? "active" : ""} rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                isActive(n.to)
                  ? "text-zinc-900"
                  : "text-zinc-400 hover:text-zinc-700"
              }`}
            >
              {n.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="ml-3 rounded-lg bg-zinc-900 px-4 py-2 text-[13px] font-semibold text-white transition-all hover:bg-zinc-800 hover:-translate-y-px hover:shadow-lg md:inline-flex hidden"
          >
            Get Estimate
          </Link>
        </div>

        <button
          className="relative z-50 text-zinc-600 transition-transform hover:rotate-90 md:hidden"
          onClick={(e) => { e.stopPropagation(); setOpen(!open); }}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-zinc-100 bg-white md:hidden transition-all duration-300 ease-out ${
          open ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="space-y-0.5 px-6 py-3">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={`block rounded-lg px-3 py-2.5 text-[14px] font-medium transition-colors ${
                isActive(n.to) ? "text-zinc-900 bg-zinc-50" : "text-zinc-400"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {n.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="mt-2 block rounded-lg bg-zinc-900 py-2.5 text-center text-[14px] font-semibold text-white"
            onClick={(e) => e.stopPropagation()}
          >
            Get Estimate
          </Link>
        </div>
      </div>
    </nav>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="border-t border-zinc-200/60 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-80">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900">
                <ThermometerSun className="h-4 w-4 text-white" />
              </div>
              <span className="text-[15px] font-bold tracking-tight">Instant Air</span>
            </Link>
            <p className="mt-4 max-w-[220px] text-[14px] leading-relaxed text-zinc-400">
              Heating and cooling done right. Serving Aurora and the greater York Region.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-teal-600" />
              <a href="tel:6479954555" className="text-[14px] font-semibold text-zinc-700 transition-colors hover:text-teal-600">647-995-4555</a>
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-400">Services</h4>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_SERVICES.map((s) => (
                <li key={s.to}>
                  <Link to={s.to} className="text-[14px] text-zinc-500 transition-colors hover:text-teal-600">{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-400">Company</h4>
            <ul className="mt-4 space-y-2.5">
              {[
                { l: "About", to: "/about" },
                { l: "Reviews", to: "/reviews" },
                { l: "All Services", to: "/services" },
                { l: "Contact", to: "/contact" },
              ].map((s) => (
                <li key={s.to}>
                  <Link to={s.to} className="text-[14px] text-zinc-500 transition-colors hover:text-teal-600">{s.l}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-400">Contact</h4>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center gap-2 text-[14px] text-zinc-500">
                <Mail className="h-3.5 w-3.5 text-zinc-400" /> info@instantairsolution.ca
              </li>
              <li className="flex items-start gap-2 text-[14px] text-zinc-500">
                <MapPin className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-zinc-400" />
                <span>164 Walton Dr, Aurora, ON L4G 3R8</span>
              </li>
              <li className="flex items-center gap-2 text-[14px] text-zinc-500">
                <ThermometerSun className="h-3.5 w-3.5 text-zinc-400" /> Mon–Sat: 7AM–9PM
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-zinc-100">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-5 sm:flex-row">
          <p className="text-[13px] text-zinc-400">© {new Date().getFullYear()} Instant Air Solution. All rights reserved.</p>
          <div className="flex gap-5 text-[13px] text-zinc-400">
            <a href="#" className="transition-colors hover:text-zinc-600">Privacy</a>
            <a href="#" className="transition-colors hover:text-zinc-600">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── Scroll Top Button ─── */
function ScrollTop() {
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);

  useEffect(() => { setShow(false); }, [pathname]);

  useEffect(() => {
    const fn = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed right-5 bottom-5 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-500 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:text-zinc-900 hover:shadow-md ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
      aria-label="Scroll to top"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}

/* ─── Layout ─── */
export default function Layout() {
  const { pathname } = useLocation();

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main
        key={pathname}
        className="min-h-screen pt-16"
        style={{ animation: "fade-up 0.4s ease-out both" }}
      >
        <Outlet />
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
}
