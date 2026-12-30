import { lazy, Suspense, useState, useEffect, useLayoutEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import FloatingHearts from "@/components/FloatingHearts";
import Celebration from "@/components/Celebration";
import useNoButtonDodge from "@/hooks/useNoButtonDodge";
import valentineBg from "@/assets/valentine-bg.jpg";
// import createRomanticMusic from "@/lib/romanticMusic";
import loveSong from "@/assets/AboutYou.mp3";
import OurStory from "./OurStory";
import Memories from "./Memories";
import JustCaca from "./JustCaca";

const MilesApart = lazy(() => import("./MilesApart"));
const Letter = lazy(() => import("./Letter"));

const introDescription = `I made this little place just for you. It's filled with a few memories, little things I wanted to share, and moments that somehow became special along the way.

Nothing too fancy, just something simple from me to make you smile. So, take your time and enjoy this little journey. ♡`;

const Index = () => {
  const [phase, setPhase] = useState<"text" | "card" | "question" | "celebration" | "our-story" | "memories" | "just-caca" | "miles-apart" | "letter">("text");
  const [displayedText, setDisplayedText] = useState("");
  const [cardOpen, setCardOpen] = useState(false);
  // const musicRef = useRef<ReturnType<typeof createRomanticMusic> | null>(null);
  const musicRef = useRef<HTMLAudioElement | null>(null);
  const { noPosition, noScale, handleNoHover } = useNoButtonDodge();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [phase]);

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
    setTimeout(() => setPhase("question"), 2200);
  };

  const handleYes = () => {
    setPhase("celebration");
  };

  const handleRestart = () => {
    setDisplayedText("");
    setCardOpen(false);
    setPhase("text");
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

              <motion.button
                type="button"
                className="relative mx-auto block aspect-[3/2] w-[min(82vw,24rem)] rounded-2xl border border-primary/40 bg-gradient-to-br from-card via-[#61283f] to-[#351c34] text-center shadow-[0_24px_70px_-24px_hsl(var(--primary)/0.8)] [perspective:1000px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                initial={{ opacity: 0, y: 22, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={cardOpen ? undefined : { y: -5, scale: 1.025 }}
                whileTap={cardOpen ? undefined : { scale: 0.98 }}
                onClick={handleOpenCard}
                disabled={cardOpen}
                aria-label={cardOpen ? "Opening your special delivery" : "Open your special delivery"}
              >
                <span className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_50%_0%,hsl(var(--rose-glow)/0.28),transparent_65%)]" aria-hidden="true" />
                <motion.div
                  className="absolute inset-x-[18%] bottom-[8%] z-10 flex h-[78%] flex-col items-center justify-center rounded-t-xl border border-[#e7c7c7]/80 bg-[#fffaf4] text-[#503b3c] shadow-xl"
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: cardOpen ? 1 : 0, y: cardOpen ? -42 : 22 }}
                  transition={{ duration: 0.75, delay: cardOpen ? 0.25 : 0, ease: "easeOut" }}
                  aria-hidden="true"
                >
                  <span className="text-4xl">💌</span>
                  <span className="mt-2 font-display text-sm font-semibold">A little surprise for you</span>
                </motion.div>
                <motion.span
                  className="absolute inset-x-0 top-0 z-30 h-[58%] origin-top border-b border-primary-foreground/15 bg-gradient-to-b from-[#a84462] to-[#77304d] shadow-lg"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    transformOrigin: "top center",
                    transformStyle: "preserve-3d",
                    backfaceVisibility: "hidden",
                  }}
                  animate={{ rotateX: cardOpen ? -175 : 0 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden="true"
                />
                <motion.span
                  className="absolute inset-x-0 bottom-0 z-20 h-[65%] bg-gradient-to-br from-[#85324f] to-[#54243f]"
                  style={{ clipPath: "polygon(0 0, 50% 70%, 100% 0, 100% 100%, 0 100%)" }}
                  animate={{ opacity: cardOpen ? 0 : 1, y: cardOpen ? 24 : 0 }}
                  transition={{ duration: 0.45, delay: cardOpen ? 0.18 : 0 }}
                  aria-hidden="true"
                />
                <motion.span
                  className="pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center"
                  animate={{ opacity: cardOpen ? 0 : 1, y: cardOpen ? 10 : 0 }}
                  transition={{ duration: 0.25 }}
                  aria-hidden="true"
                >
                  <motion.span
                    className="mb-3 grid h-16 w-16 place-items-center rounded-full border border-accent/50 bg-background/30 text-4xl shadow-[0_0_30px_hsl(var(--accent)/0.3)] backdrop-blur-sm"
                    animate={{ y: [0, -4, 0], rotate: [0, 3, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    💌
                  </motion.span>
                  <span className="font-display text-xl font-bold text-primary-foreground sm:text-2xl">
                    Tap to Open
                  </span>
                  <span className="mt-1 font-body text-sm text-primary-foreground/75">
                    A little love, just for you
                  </span>
                </motion.span>
                <span className="pointer-events-none absolute left-6 top-6 z-40 text-accent" aria-hidden="true">✦</span>
                <span className="pointer-events-none absolute right-8 top-10 z-40 text-primary-foreground/70" aria-hidden="true">✧</span>
              </motion.button>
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
            <JustCaca onNext={() => setPhase("miles-apart")} />
          </motion.div>
        )}

        {phase === "miles-apart" && (
          <motion.div
            key="miles-apart"
            className="relative z-10 flex min-h-screen items-center justify-center px-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8 }}
          >
            <Suspense fallback={null}>
              <MilesApart onNext={() => setPhase("letter")} />
            </Suspense>
          </motion.div>
        )}

        {phase === "letter" && (
          <motion.div
            key="letter"
            className="relative z-10 flex min-h-screen items-center justify-center px-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8 }}
          >
            <Suspense fallback={null}>
              <Letter onRestart={handleRestart} />
            </Suspense>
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
