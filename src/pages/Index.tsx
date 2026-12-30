import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import FloatingHearts from "@/components/FloatingHearts";
import Celebration from "@/components/Celebration";
import useNoButtonDodge from "@/hooks/useNoButtonDodge";
import valentineBg from "@/assets/valentine-bg.jpg";
// import createRomanticMusic from "@/lib/romanticMusic";
import loveSong from "@/assets/song.mp3";
import OurStory from "./OurStory";
import Memories from "./Memories";
import JustCaca from "./JustCaca";

const introDescription = `I made this little place just for you. It's filled with a few memories, little things I wanted to share, and moments that somehow became special along the way.

Nothing too fancy, just something simple from me to make you smile. So, take your time and enjoy this little journey. ♡`;

const Index = () => {
  const [phase, setPhase] = useState<"text" | "card" | "question" | "celebration" | "our-story" | "memories" | "just-caca">("text");
  const [displayedText, setDisplayedText] = useState("");
  const [cardOpen, setCardOpen] = useState(false);
  // const musicRef = useRef<ReturnType<typeof createRomanticMusic> | null>(null);
  const musicRef = useRef<HTMLAudioElement | null>(null);
  const { noPosition, noScale, handleNoHover } = useNoButtonDodge();

  // Cleanup music on unmount
  useEffect(() => {
    return () => {
      if (musicRef.current) {
        musicRef.current.pause();
        musicRef.current.currentTime = 0;
      }
    };
  }, []);

  // Keep the original typewriter effect without automatically advancing.
  useEffect(() => {
    if (phase !== "text") return;
    let i = 0;
    const interval = setInterval(() => {
      if (i < introDescription.length) {
        setDisplayedText(introDescription.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 40);
    return () => clearInterval(interval);
  }, [phase]);

  const handleBegin = () => {
    if (!musicRef.current) {
      musicRef.current = new Audio(loveSong);
      musicRef.current.loop = true;
      musicRef.current.volume = 0.5;
    }

    void musicRef.current.play().then(
      () => {
        toast("🎵 Can you hear the music of love? 🎶", {
          className: "valentine-toast",
          duration: 3000,
        });
      },
      () => {
        toast("The music couldn't start, but the journey can still begin.", {
          className: "valentine-toast",
          duration: 3000,
        });
      },
    );
    setPhase("card");
  };

  const handleOpenCard = () => {
    setCardOpen(true);
    setTimeout(() => setPhase("question"), 2000);
  };

  const handleYes = () => {
    setPhase("celebration");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <FloatingHearts />

      {/* Background image overlay */}
      <div
        className="fixed inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `url(${valentineBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />

      {/* Phase 1: Romantic Text */}
      <AnimatePresence mode="wait">
        {phase === "text" && (
          <motion.div
            key="text"
            className="relative z-10 flex min-h-screen items-center justify-center px-6"
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8 }}
          >
            <div className="max-w-2xl text-center">
              <motion.h1
                className="font-display text-2xl md:text-4xl font-bold text-primary mb-2"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
              >
                A Little Something for You 🍬
              </motion.h1>
              <p className="font-body text-lg md:text-2xl italic text-muted-foreground mb-6">
                Made with a little thought, and a little smile.
              </p>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="mb-5 text-5xl"
              >
                💝
              </motion.div>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-primary mb-6">
                Hey, Caca!
              </h2>
              <p className="font-body text-lg md:text-2xl leading-relaxed text-foreground/90 whitespace-pre-line">
                {displayedText}
                <span className="inline-block w-0.5 h-6 bg-accent ml-1 animate-pulse" />
              </p>
              <motion.button
                type="button"
                className="mt-8 rounded-xl bg-gradient-to-r from-primary to-rose-glow px-8 py-3 font-display text-lg font-bold text-primary-foreground shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBegin}
              >
                Let's Begin ♡
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Phase 2: Valentine Card */}
        {phase === "card" && (
          <motion.div
            key="card"
            className="relative z-10 flex min-h-screen items-center justify-center px-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center">
              <motion.h2
                className="font-display text-2xl md:text-4xl text-accent mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                You have a special delivery... 💌
              </motion.h2>

              {!cardOpen ? (
                <motion.div
                  className="relative mx-auto w-72 md:w-96 h-48 md:h-64 rounded-xl bg-gradient-to-br from-primary to-rose-glow shadow-2xl animate-pulse-glow cursor-pointer flex items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleOpenCard}
                >
                  <div className="text-center">
                    <p className="text-5xl mb-3">💌</p>
                    <p className="font-display text-xl text-primary-foreground font-bold">
                      Tap to Open
                    </p>
                    <p className="font-body text-sm text-primary-foreground/70 mt-1">
                      (with love inside)
                    </p>
                  </div>
                  {/* Decorative hearts */}
                  {[...Array(4)].map((_, i) => (
                    <span
                      key={i}
                      className="absolute animate-sparkle text-lg"
                      style={{
                        top: `${10 + i * 20}%`,
                        left: i % 2 === 0 ? "5%" : "85%",
                        animationDelay: `${i * 0.4}s`,
                      }}
                    >
                      ✨
                    </span>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  className="relative mx-auto w-72 md:w-96"
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: -170 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  style={{ perspective: 800, transformStyle: "preserve-3d", transformOrigin: "left center" }}
                >
                  <div className="w-full h-48 md:h-64 rounded-xl bg-gradient-to-br from-primary to-rose-glow shadow-2xl flex items-center justify-center">
                    <p className="font-display text-2xl text-primary-foreground">
                      Opening... 💕
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {/* Phase 3: The Question */}
        {phase === "question" && (
          <motion.div
            key="question"
            className="relative z-10 flex min-h-screen items-center justify-center px-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center max-w-lg">
              <motion.div
                className="text-6xl mb-6"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                🌹
              </motion.div>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-primary mb-4">
                Do You Miss Me? 💗
              </h2>
              <p className="font-body text-lg md:text-xl text-muted-foreground mb-12">
                Just a tiny bit? 🙈
              </p>

              <div className="flex items-center justify-center gap-8 relative">
                {/* YES Button */}
                <motion.button
                  className="px-10 py-4 rounded-xl bg-gradient-to-r from-primary to-rose-glow text-primary-foreground font-display text-xl md:text-2xl font-bold shadow-lg"
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{
                    boxShadow: [
                      "0 0 20px hsl(350 80% 55% / 0.4)",
                      "0 0 40px hsl(350 80% 55% / 0.6)",
                      "0 0 20px hsl(350 80% 55% / 0.4)",
                    ],
                  }}
                  transition={{ boxShadow: { repeat: Infinity, duration: 2 } }}
                  onClick={handleYes}
                >
                  YES! 💕
                </motion.button>

                {/* NO Button - dodges away */}
                <motion.button
                  className="px-8 py-3 rounded-xl border border-border text-muted-foreground font-display text-lg"
                  style={{
                    transform: `translate(${noPosition.x}px, ${noPosition.y}px) scale(${noScale})`,
                    transition: "transform 0.3s ease-out",
                  }}
                  onMouseEnter={handleNoHover}
                  onTouchStart={handleNoHover}
                  onClick={handleNoHover}
                >
                  No 🙈
                </motion.button>
              </div>

              <motion.p
                className="mt-8 font-body text-sm text-muted-foreground italic"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
              >
                Be honest... I won't tell anyone 🤭
              </motion.p>
            </div>
          </motion.div>
        )}

        {phase === "our-story" && (
          <motion.div
            key="our-story"
            className="relative z-10 flex min-h-screen items-center justify-center px-4 sm:px-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <OurStory onContinue={() => setPhase("memories")} />
          </motion.div>
        )}

        {phase === "memories" && (
          <motion.div
            key="memories"
            className="relative z-10 flex min-h-screen items-center justify-center px-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Memories onNext={() => setPhase("just-caca")} />
          </motion.div>
        )}

        {phase === "just-caca" && (
          <motion.div
            key="just-caca"
            className="relative z-10 flex min-h-screen items-center justify-center px-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <JustCaca />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Celebration */}
      <Celebration
        show={phase === "celebration"}
        onContinue={() => setPhase("our-story")}
      />
    </div>
  );
};

export default Index;
