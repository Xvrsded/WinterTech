"use client";

import { useState, useEffect } from "react";
import { Menu, X, Snowflake } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (label: string, href: string) => {
    setActive(label);
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          transition: "all 0.4s ease",
          background: scrolled
            ? "rgba(255,255,255,0.9)"
            : "transparent",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderBottom: scrolled
            ? "1px solid rgba(74,144,255,0.15)"
            : "1px solid transparent",
          boxShadow: scrolled ? "0 4px 24px rgba(74,144,255,0.08)" : "none",
        }}
      >
        <div
          className="container-site"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "72px",
          }}
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={() => handleNavClick("Home", "#home")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              textDecoration: "none",
            }}
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                background: "linear-gradient(135deg, #2563EB 0%, #60A5FA 100%)",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 12px rgba(37,99,235,0.3)",
              }}
            >
              <Snowflake size={20} color="white" strokeWidth={2.5} />
            </div>
            <span
              style={{
                fontWeight: 800,
                fontSize: "1.25rem",
                letterSpacing: "-0.03em",
                background: "linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              WinterTech
            </span>
          </a>

          {/* Center Nav — Desktop */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
            className="nav-links-desktop"
          >
            {navLinks.map((link) => (
              <button
                key={link.label}
                id={`nav-${link.label.toLowerCase()}`}
                onClick={() => handleNavClick(link.label, link.href)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "8px 16px",
                  borderRadius: "10px",
                  fontSize: "0.9rem",
                  fontWeight: active === link.label ? 600 : 500,
                  color:
                    active === link.label ? "#2563EB" : (scrolled ? "#475569" : "#334155"),
                  transition: "all 0.2s ease",
                  backgroundColor:
                    active === link.label
                      ? "rgba(37,99,235,0.08)"
                      : "transparent",
                  fontFamily: "Inter, sans-serif",
                  letterSpacing: "0.01em",
                }}
                onMouseEnter={(e) => {
                  if (active !== link.label) {
                    (e.target as HTMLButtonElement).style.color = "#2563EB";
                    (e.target as HTMLButtonElement).style.backgroundColor =
                      "rgba(37,99,235,0.05)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (active !== link.label) {
                    (e.target as HTMLButtonElement).style.color = scrolled ? "#475569" : "#334155";
                    (e.target as HTMLButtonElement).style.backgroundColor =
                      "transparent";
                  }
                }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA — Desktop */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <a
              href="#contact"
              id="nav-get-started"
              onClick={() => handleNavClick("Contact", "#contact")}
              className="btn-primary"
              style={{
                textDecoration: "none",
                display: "inline-block",
                padding: "10px 22px",
                fontSize: "0.875rem",
              }}
            >
              Get Started
            </a>
            {/* Mobile hamburger */}
            <button
              id="nav-mobile-toggle"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                background: "none",
                border: "1px solid rgba(74,144,255,0.2)",
                borderRadius: "8px",
                padding: "8px",
                cursor: "pointer",
                color: scrolled ? "#475569" : "#334155",
                display: "none",
              }}
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{
              position: "fixed",
              top: "72px",
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(255,255,255,0.95)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              zIndex: 99,
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.label}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => handleNavClick(link.label, link.href)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "16px 20px",
                  borderRadius: "12px",
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  color: active === link.label ? "#2563EB" : "#0F172A",
                  backgroundColor:
                    active === link.label
                      ? "rgba(37,99,235,0.08)"
                      : "transparent",
                  textAlign: "left",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {link.label}
              </motion.button>
            ))}
            <div style={{ marginTop: "16px" }}>
              <a
                href="#contact"
                onClick={() => handleNavClick("Contact", "#contact")}
                className="btn-primary"
                style={{
                  textDecoration: "none",
                  display: "block",
                  textAlign: "center",
                  padding: "14px 24px",
                  fontSize: "1rem",
                }}
              >
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </>
  );
}
