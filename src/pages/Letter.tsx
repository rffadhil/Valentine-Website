import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface LetterProps {
  onRestart: () => void;
}

const Letter = ({ onRestart }: LetterProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-10 text-center sm:px-6 sm:py-14">
      <motion.header
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <motion.div
          className="mb-5 text-6xl"
          animate={{ y: [0, -5, 0], rotate: [0, 3, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        >
          💌
        </motion.div>
        <h1 className="mb-4 font-display text-4xl font-bold text-primary md:text-6xl">
          A Little Letter 💌
        </h1>
        <p className="font-body text-xl text-foreground/90 md:text-2xl">
          A few words I&apos;ve been meaning to share. ♡
        </p>
      </motion.header>

      <div className="mx-auto mt-10 w-full max-w-3xl sm:mt-12">
        <AnimatePresence mode="wait" initial={false}>
          {!showLetter ? (
            <motion.div
              key="closed-envelope"
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24, scale: 0.94, rotateX: -16 }}
              transition={{ duration: 0.55, ease: "easeInOut" }}
              style={{ perspective: 900 }}
            >
              <p className="mb-4 font-display text-lg italic text-accent">
                A little letter from Api 🔥
              </p>
              <motion.button
                type="button"
                className="group relative block h-56 w-full max-w-md rounded-2xl border border-primary/40 bg-gradient-to-br from-[#85324f] via-[#682b49] to-[#40213b] shadow-[0_24px_70px_-28px_hsl(var(--primary)/0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:h-64"
                onClick={() => setIsOpen(true)}
                disabled={isOpen}
                animate={{ scale: isOpen ? 0.97 : 1, y: isOpen ? 8 : 0 }}
                whileHover={{ scale: 1.025, y: -3 }}
                whileTap={{ scale: 0.98 }}
                aria-label="Open the envelope for Caca"
              >
                <motion.span
                  className="absolute inset-x-0 top-0 z-20 h-[58%] origin-top border-b border-primary-foreground/15 bg-gradient-to-b from-[#bd5a76] to-[#91405f] shadow-lg"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    transformOrigin: "top center",
                    transformStyle: "preserve-3d",
                    backfaceVisibility: "hidden",
                  }}
                  animate={{ rotateX: isOpen ? -175 : 0 }}
                  transition={{ duration: 0.65, ease: "easeInOut" }}
                  onAnimationComplete={() => {
                    if (isOpen) setShowLetter(true);
                  }}
                  aria-hidden="true"
                />
                <span
                  className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-br from-[#75304d] to-[#54243f]"
                  style={{ clipPath: "polygon(0 0, 50% 72%, 100% 0, 100% 100%, 0 100%)" }}
                  aria-hidden="true"
                />
                <span
                  className="absolute left-1/2 top-[58%] z-10 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-accent/70 bg-[#6b2b47] font-display text-xl text-accent shadow-lg transition-transform duration-300 group-hover:scale-110"
                  aria-hidden="true"
                >
                  ♡
                </span>
                <span className="absolute inset-x-0 bottom-5 z-10 font-display text-2xl font-semibold text-primary-foreground sm:text-3xl">
                  For Caca 🍬
                </span>
                <span className="sr-only">Open the envelope</span>
              </motion.button>

              <motion.button
                type="button"
                className="mt-7 rounded-xl bg-gradient-to-r from-primary to-rose-glow px-7 py-3 font-display text-lg font-bold text-primary-foreground shadow-lg sm:px-8"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(true)}
                disabled={isOpen}
              >
                Open My Letter ♡
              </motion.button>
            </motion.div>
          ) : (
            <motion.article
              key="open-letter"
              className="rounded-2xl border border-primary/25 bg-[#fffaf4] px-5 py-7 text-left shadow-[0_25px_80px_-30px_hsl(var(--primary)/0.6)] sm:px-10 sm:py-10"
              initial={{ opacity: 0, y: 42, scale: 0.96, rotateX: 5 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              aria-label="Letter for Caca"
            >
              <p className="mb-6 text-center font-display text-base italic text-[#9a5266] sm:text-lg">
                A little letter from Api 🔥
              </p>
              <div className="space-y-5 font-body text-lg leading-relaxed text-[#503b3c] sm:text-xl sm:leading-[1.8]">
                <p className="font-display text-2xl font-semibold sm:text-3xl">Dear Caca,</p>
                <p>
                  Thank you for being a part of some of my favorite memories. From our SMK and pondok days to all those little moments we&apos;ve shared, I&apos;m glad our paths crossed.
                </p>
                <p>
                  It&apos;s funny how ordinary moments can turn into memories that make us smile whenever we remember them.
                </p>
                <p>
                  Even though we&apos;re now in different places, I hope we never run out of little stories to share, random conversations, and reasons to laugh.
                </p>
                <p>
                  I don&apos;t really know how to put everything into words, but I just want you to know that I&apos;m grateful to have met you.
                </p>
                <p>
                  Stay happy, keep smiling, and always be yourself.
                </p>
                <p>
                  With a little warmth,<br />
                  <span className="font-display text-xl font-semibold">Api 🔥</span>
                </p>
                <p className="border-t border-[#d9c4c2] pt-4 text-base italic text-[#805d64] sm:text-lg">
                  P.S. I hope this little website made you smile. 🤭
                </p>
              </div>
            </motion.article>
          )}
        </AnimatePresence>

        {showLetter && (
          <motion.footer
            className="mt-10 pb-4"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45 }}
          >
            <p className="font-display text-xl italic text-accent sm:text-2xl">
              The End... or maybe just another beginning. ♡
            </p>
            <motion.button
              type="button"
              className="mt-6 rounded-xl border border-primary/40 bg-card/70 px-7 py-3 font-display text-lg font-bold text-foreground shadow-lg backdrop-blur-sm"
              whileHover={{ scale: 1.05, backgroundColor: "hsl(var(--primary) / 0.16)" }}
              whileTap={{ scale: 0.95 }}
              onClick={onRestart}
            >
              Back to the Beginning
            </motion.button>
          </motion.footer>
        )}
      </div>
    </section>
  );
};

export default Letter;
