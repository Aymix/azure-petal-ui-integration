"use client";

import { motion } from "framer-motion";
import { useLottie } from "lottie-react";
import { useEffect, useState } from "react";

export const Hero = () => {
  const [backgroundData, setBackgroundData] = useState(null);
  const [logoData, setLogoData] = useState(null);

  useEffect(() => {
    const replaceColors = (data: any) => {
      let jsonString = JSON.stringify(data);

      // 1. Replace yellow color arrays
      jsonString = jsonString.replace(/\[1,0\.\d+,0,1\]/g, '[0,0.498,1,1]')
        .replace(/\[1,0\.\d+,0\.1\d+,1\]/g, '[0,0.498,1,1]');

      // 2. Replace the background image asset
      const newBase64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACgCAYAAACLz2ctAAAFWElEQVR4nO3dy27bRhSA4fMkqZNs10W7KdC97NoL7LIFuqhLvyIL7bv0S7ToVvS7NOnWbRZA27Rpm9RJat9XyYIsW7IdS54oStR8A8IeUeSQM/zMDIeS3VvefGSAAmMA2jEAzRgApowAs90HA9CGAWjGADRjAJgxAMx2HwxAGwagGQPQjAFgxgAw230wAG0YgGYMQDMGgBkDwGz3wQC0YQCacQA1GABmvw9eAKBhAJpxADUYAGa/D14AoGEAmnEANRgAZr8PXgCgYQCacQA1GABmvz8A9A9AwwA0YwCYMQDMdn8A6B+AhgFoxoD/r98fD6BBADoGAByA3d4H9A9AgwB0DODf3m9/H9A5AA0C8N9yP6BfADoG4Gf2698P6BaAjgEg2vUBfQGQMQBAtusDbgMgYwAArD8AbwMgZAAAtD8ArwMgYgAAzH8A7wEgYAAAjH8A7wEgYAAAfP+F+B7wOACMgwAY54X4HvA4AIyDABjnH8T3f8cA8XEAiEcBIE4BfPd8DPAQAEY+AIyTBv7L833fV8AnADBmAMBvBv75uef7uq+ApwAwZgDAbwX+ef/XfV/XfQJ8XgAsNQHw694f79667+v6D/BnAbAUA9Cs98f7r/YF8GcBsBQD0OzXvT9elS9oXwB/FgBLMQDNHnx9ffvNvsD6BfBvAVhSAljrA9K+vP0CWFICWOsD8rr9AnhaAJYSAI/X8nX9AfgpAJZIAKv8Svl0S8f7734KAC8BAMpPAX96qPfHy/e+f/v66R8AsCQEUM8B+On69vubP66vXz8fAsBSCACX6gD+dn3rX76P/vVvAnhaAAD+9H300/fR8vWPr+Pr7z79EwDeIwCArxEAwNf/B8S/fof5+/e4v/vD73YAXBIAAOf9YV+A7Pvp5u/fD/7unT5vAmBJAOCP79u37+98v7788vXr+7++///8mQC8FAHAf88B+L++ffv+zt+906f363cDcE0AgO/fR5/ebwC8RwAAX/8fEP/6HenvPyLe//0O8/fvYX/3h9/tAJgSAMAffp9+/n569Xv/u//+fwPwcgUA73+fvn0/vV9f3v1SvwHguwgA/vA7+vC7fvn68vX19/u7HQCfAwAY5/3h37+fH/zd1++Tf/36/vMB8LkBAO/fRz+93wB4DQDAz/yXv3v658ffvX/76m/Y88Uf0XW/3u9/qX8AgL8ZAPD/8v5483/9ev66D8Dn6n593//S738C/FkAAP7vfr/9Zvz7Xv5+/6X6X6p/AL8AADD+++/2z87Xf7fzfP+F/9tP8N37+vUD9A9AAwAcNPDf7ue/Lp/++P4L/7dv/N9+gu/fD8A9AAAAxP/V739dff8P0D8AAAD6vwD9A9AAALcPwNMAPAYAAAAAfALwNACP6379H+A/AJ/+9X//z9fX9f8D9LvfHwAAAAD9X/f77f+6bwC+BwAAAMAnAE8D8Lju1/8B/r79AnhaAP/PvxD5APjHAKB9H/D36fOn/7v99ffz078Y2L7u6/b/fN/X/QHgfwDg36f/p9pX9e/Tpxv/3X76F/eX78T3v/Qf9xfv/6B/73f0/+O7v/8D9PP9+z/oX/zPvn7/X5/fr4+v+f4j/vc16l9/fLcG+McAoO1r7n9n/7oPgL8YAPz7n/e/r58/f/9f76+/77/uA/BvAcC//77/f7///wH6AQCAz+/X/wH6nwH69fV9BPrHAKDd++8AfgOAfwwA2gDAdT/f9xGgAQC6fwCo/geA6p8Buj4AdH8A6v8AqfoHAIAfAP/f9/M=";

      const newImageUrl = "image_0";
      // Replacing the specific asset. Note: Lottie images use "p" for path
      jsonString = jsonString.replace(/"id":"image_0","p":"[^"]+"/, `"id":"${newImageUrl}","p":"${newBase64}"`);

      return JSON.parse(jsonString);
    };

    fetch("https://cdn.prod.website-files.com/62bea2cbf34c5aab20d2c8c0/65605eb6eca27e96dba6a6b2_Disruptive%20-%20Final.json")
      .then(res => res.json())
      .then(data => setBackgroundData(replaceColors(data)));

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
          {/* Brand Name - Character-by-character stagger reveal */}
          <div className="flex flex-col items-center mb-8">
            {["AZURE", "PETAL"].map((word, wi) => (
              <div key={wi} className="flex overflow-hidden">
                {word.split("").map((char, ci) => (
                  <motion.span
                    key={ci}
                    initial={{ opacity: 0, y: 60, rotateX: -40 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{
                      duration: 0.8,
                      ease: [0.16, 1, 0.3, 1],
                      delay: wi * 0.4 + ci * 0.07 + 0.3,
                    }}
                    className={`text-6xl md:text-8xl lg:text-[10rem] font-bold tracking-[0.15em] uppercase leading-none inline-block ${ci === 0 ? "text-[#007FFF]" : "text-white"
                      }`}
                    style={{ display: "inline-block" }}
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
            ))}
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
        <div className="w-[1px] h-12 bg-[#007FFF]/50 relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 48] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-4 bg-[#007FFF]"
          />
        </div>
      </motion.div>
    </section>
  );
};
