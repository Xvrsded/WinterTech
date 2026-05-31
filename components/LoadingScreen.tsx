"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Snowflake } from "lucide-react";

type Particle = {
  id: number;
  w: number;
  h: number;
  left: number;
  duration: number;
  delay: number;
};

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate snow particles for the loading screen
    setParticles(
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        w: Math.random() * 6 + 2,
        h: Math.random() * 6 + 2,
        left: Math.random() * 100,
        duration: Math.random() * 3 + 2,
        delay: Math.random() * 2,
      }))
    );

    // Hide loading screen after 2.5 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            background: "linear-gradient(135deg, #0A0F24 0%, #1E40AF 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {/* Falling Snow Particles */}
          {particles.map((p) => (
            <div
              key={p.id}
              style={{
                position: "absolute",
                width: `${p.w}px`,
                height: `${p.h}px`,
                borderRadius: "50%",
                background: "rgba(255, 255, 255, 0.8)",
                top: "-10px",
                left: `${p.left}%`,
                animation: `snowfall-vertical ${p.duration}s ${p.delay}s linear infinite`,
                pointerEvents: "none",
                boxShadow: "0 0 10px rgba(255,255,255,0.8)",
              }}
            />
          ))}

          {/* Big Glowing Snowflake */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotate: -45 }}
            animate={{ scale: [1, 1.1, 1], opacity: 1, rotate: 0 }}
            transition={{
              duration: 2,
              ease: "easeOut",
              scale: {
                repeat: Infinity,
                duration: 1.5,
                ease: "easeInOut",
              },
            }}
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Glow effect */}
            <motion.div
              animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              style={{
                position: "absolute",
                width: "150px",
                height: "150px",
                background: "rgba(96, 165, 250, 0.4)",
                borderRadius: "50%",
                filter: "blur(40px)",
                zIndex: 0,
              }}
            />
            <Snowflake
              size={120}
              color="#FFFFFF"
              strokeWidth={1}
              style={{ zIndex: 1, filter: "drop-shadow(0 0 20px rgba(255,255,255,0.6))" }}
            />
          </motion.div>

          <style>{`
            @keyframes snowfall-vertical {
              0% { transform: translateY(-10vh) translateX(0); opacity: 1; }
              100% { transform: translateY(110vh) translateX(20px); opacity: 0; }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
