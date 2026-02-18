"use client";

import { motion } from "framer-motion";
import { useLottie } from "lottie-react";
import { useEffect, useState } from "react";

export const Hero = () => {
  const [backgroundData, setBackgroundData] = useState(null);
  const [logoData, setLogoData] = useState(null);

  useEffect(() => {
    // Fetch background Lottie data
    fetch("https://cdn.prod.website-files.com/62bea2cbf34c5aab20d2c8c0/65605eb6eca27e96dba6a6b2_Disruptive%20-%20Final.json")
      .then(res => res.json())
      .then(data => setBackgroundData(data));

    // Fetch logo Lottie data
    fetch("https://cdn.prod.website-files.com/62bea2cbf34c5aab20d2c8c0/65605ddc0e0fd044327c4382_Disruptive%20Logo%20-%20Final.json")
      .then(res => res.json())
      .then(data => setLogoData(data));
  }, []);

  // Background Lottie Options - Forced to cover
  const bgLottieOptions = {
    animationData: backgroundData,
    loop: true,
    autoplay: true,
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice',
    },
  };

  // Logo Lottie Options
  const logoLottieOptions = {
    animationData: logoData,
    loop: false,
    autoplay: true,
  };

  const { View: BgView, setSpeed: setBgSpeed } = useLottie(bgLottieOptions, {
    height: '100%',
    width: '100%',
  });

  const { View: LogoView, setSpeed: setLogoSpeed } = useLottie(logoLottieOptions);

  useEffect(() => {
    if (backgroundData) setBgSpeed(0.4); // Atmospheric speed
  }, [backgroundData, setBgSpeed]);

  useEffect(() => {
    if (logoData) setLogoSpeed(0.7); // Premium reveal
  }, [logoData, setLogoSpeed]);

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black">
      {/* Main Background Lottie - Full Viewport Coverage */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="w-screen h-screen">
          {backgroundData && BgView}
        </div>
      </div>

      {/* Content Container */}
      <div className="container z-10 text-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          {/* Logo Lottie Animation */}
          <div className="w-80 h-80 md:w-[500px] md:h-[500px] mb-8">
            {logoData && LogoView}
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-[10px] tracking-[0.3em] text-muted uppercase">Scroll Down</span>
        <div className="w-[1px] h-12 bg-gold/50 relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 48] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-4 bg-gold"
          />
        </div>
      </motion.div>
    </section>
  );
};
