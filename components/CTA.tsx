"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ArrowRight, MessageSquare, Gift } from "lucide-react";

type Particle = { id: number; w: number; h: number; top: number; left: number; duration: number; delay: number };

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setParticles(
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        w: Math.random() * 4 + 2,
        h: Math.random() * 4 + 2,
        top: Math.random() * 100,
        left: Math.random() * 100,
        duration: Math.random() * 6 + 8,
        delay: Math.random() * 4,
      }))
    );
  }, []);

  return (
    <section
      id="contact"
      style={{
        padding: "100px 0",
        background: "#FFFFFF",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="container-site" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          style={{
            position: "relative",
            background: "linear-gradient(135deg, #1E3A8A 0%, #1D4ED8 35%, #2563EB 65%, #3B82F6 100%)",
            borderRadius: "32px",
            padding: "80px 60px",
            overflow: "hidden",
            boxShadow: "0 32px 80px rgba(37,99,235,0.35)",
            minHeight: "450px", // ensure box has enough height for lid
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          {/* Lid / Gift Cover */}
          <AnimatePresence>
            {!isOpen && (
              <motion.div
                exit={{ y: "-100%", opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.8, ease: [0.75, 0, 0.25, 1] }}
                onClick={() => setIsOpen(true)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 20,
                  cursor: "pointer",
                  background: "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)", // Dark elegant gift box
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "inset 0 0 100px rgba(0,0,0,0.5)",
                }}
              >
                {/* CSS Ribbon Vertical */}
                <div style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "60px",
                  background: "linear-gradient(90deg, #F59E0B, #FCD34D, #F59E0B)",
                  boxShadow: "0 0 20px rgba(245, 158, 11, 0.4)",
                  zIndex: 1
                }} />
                
                {/* CSS Ribbon Horizontal */}
                <div style={{
                  position: "absolute",
                  top: "50%",
                  left: 0,
                  right: 0,
                  transform: "translateY(-50%)",
                  height: "60px",
                  background: "linear-gradient(180deg, #F59E0B, #FCD34D, #F59E0B)",
                  boxShadow: "0 0 20px rgba(245, 158, 11, 0.4)",
                  zIndex: 1
                }} />

                {/* Bow center knot */}
                <div style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "70px",
                  height: "70px",
                  background: "radial-gradient(circle, #FEF3C7, #F59E0B)",
                  borderRadius: "50%",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
                  zIndex: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <Gift size={32} color="#92400E" strokeWidth={2.5} />
                </div>

                {/* Text prompt */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    position: "relative",
                    zIndex: 3,
                    marginTop: "160px",
                    background: "rgba(15, 23, 42, 0.8)",
                    backdropFilter: "blur(8px)",
                    padding: "12px 24px",
                    borderRadius: "100px",
                    border: "1px solid rgba(245, 158, 11, 0.5)",
                    color: "#FCD34D",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
                  }}
                >
                  Buka Kado Spesial Anda!
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Actual Content (Hidden until opened) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isOpen ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              position: "relative",
              zIndex: 2,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: "24px",
              width: "100%",
            }}
          >
            {/* Ice mountain SVG for interior */}
            <div
              style={{
                position: "absolute",
                bottom: "-150px",
                left: "-60px",
                right: "-60px",
                height: "200px",
                pointerEvents: "none",
                zIndex: -1,
              }}
            >
              <svg
                viewBox="0 0 1200 200"
                preserveAspectRatio="none"
                style={{ width: "100%", height: "100%" }}
              >
                <polygon
                  points="0,200 150,50 300,130 500,20 700,110 900,40 1050,100 1200,30 1200,200"
                  fill="rgba(255,255,255,0.06)"
                />
              </svg>
            </div>

            {/* Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                background: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "100px",
                padding: "6px 16px",
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "rgba(255,255,255,0.9)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              <MessageSquare size={12} />
              Get In Touch
            </div>

            <h2
              style={{
                fontSize: "clamp(2rem, 5vw, 3.4rem)",
                fontWeight: 900,
                color: "white",
                lineHeight: 1.1,
                letterSpacing: "-0.04em",
                maxWidth: "680px",
              }}
            >
              Punya Ide atau Proyek?
            </h2>

            <p
              style={{
                fontSize: "1.1rem",
                color: "rgba(255,255,255,0.8)",
                lineHeight: 1.7,
                maxWidth: "520px",
              }}
            >
              Mari diskusikan kebutuhan Anda dan wujudkan solusi digital yang
              tepat bersama WinterTech.
            </p>

            {/* CTA Buttons */}
            <div
              style={{
                display: "flex",
                gap: "14px",
                flexWrap: "wrap",
                justifyContent: "center",
                marginTop: "8px",
              }}
            >
              <a
                href="mailto:gunturirwansyahh@gmail.com"
                id="cta-email-btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  background: "white",
                  color: "#1E40AF",
                  padding: "16px 32px",
                  borderRadius: "16px",
                  textDecoration: "none",
                  fontWeight: 700,
                  fontSize: "1rem",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-3px)";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 16px 40px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 8px 24px rgba(0,0,0,0.15)";
                }}
              >
                Hubungi Kami Sekarang
                <ArrowRight size={18} />
              </a>
              <a
                href="https://wa.me/6281519308407"
                id="cta-wa-btn"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  background: "rgba(255,255,255,0.12)",
                  color: "white",
                  padding: "16px 28px",
                  borderRadius: "16px",
                  textDecoration: "none",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  border: "1px solid rgba(255,255,255,0.25)",
                  transition: "all 0.3s ease",
                  backdropFilter: "blur(8px)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.2)";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.12)";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                }}
              >
                💬 WhatsApp
              </a>
            </div>

            {/* Contact info updated email */}
            <div
              style={{
                display: "flex",
                gap: "32px",
                marginTop: "16px",
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              <a
                href="mailto:gunturirwansyahh@gmail.com"
                style={{
                  color: "rgba(255,255,255,0.7)",
                  textDecoration: "none",
                  fontSize: "0.85rem",
                  fontWeight: 500,
                  transition: "color 0.2s",
                }}
              >
                📧 gunturirwansyahh@gmail.com
              </a>
              <a
                href="tel:+6281519308407"
                style={{
                  color: "rgba(255,255,255,0.7)",
                  textDecoration: "none",
                  fontSize: "0.85rem",
                  fontWeight: 500,
                  transition: "color 0.2s",
                }}
              >
                📱 +62 815-1930-8407
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact .container-site > div {
            padding: 48px 24px !important;
          }
        }
      `}</style>
    </section>
  );
}
