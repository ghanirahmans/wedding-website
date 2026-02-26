"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/lib/config";
import Image from "next/image";
import { useMusic } from "./MusicProvider";
import { HiEnvelopeOpen } from "react-icons/hi2";

export function CoverOverlay() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { playMusic } = useMusic();

  useEffect(() => {
    setIsMounted(true);
    // Check localStorage if already opened
    if (localStorage.getItem("invitationOpened") === "true") {
      setIsOpen(true);
    }
  }, []);

  // Lock body scroll when overlay is open
  useEffect(() => {
    if (!isMounted) return;
    
    if (!isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen, isMounted]);

  const handleOpen = () => {
    setIsOpen(true);
    localStorage.setItem("invitationOpened", "true");
    playMusic();
  };

  // Prevent hydration mismatch by not rendering anything until mounted
  if (!isMounted) return null;

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-primary-800 text-primary-50 px-6 overflow-hidden"
        >
          <div className="absolute inset-0 z-0 opacity-80 mix-blend-overlay">
            <Image
              src={siteConfig.media.heroImage}
              alt="Cover Background"
              fill
              priority
              className="object-cover object-center"
            />
          </div>
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-primary-900/80 to-transparent z-0"></div>
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-primary-900/80 to-transparent z-0"></div>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-center z-10 max-w-md w-full"
          >
            <p className="text-sm tracking-widest uppercase mb-4 text-gold-400">Undangan Pernikahan</p>
            <h1 className="text-5xl md:text-6xl font-serif mb-6 text-primary-50">
              {siteConfig.couple.name}
            </h1>
            <p className="font-sans text-lg mb-8 text-primary-100/90">
              {siteConfig.weddingDate.displayDate}
            </p>
            
            <div className="text-center italic font-serif text-sm px-4 mb-10 text-primary-100/80">
              "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya..."
            </div>

            <button
              onClick={handleOpen}
              className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold-500 hover:bg-gold-400 text-white font-medium rounded-full transition-all duration-300 shadow-lg hover:shadow-gold-500/30 overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
              <HiEnvelopeOpen className="text-xl relative z-10" />
              <span className="relative z-10">Buka Undangan</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
