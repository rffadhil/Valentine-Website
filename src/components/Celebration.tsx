/** @format */

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

interface CelebrationProps {
  show: boolean;
  onContinue: () => void;
}

const Celebration = ({ show, onContinue }: CelebrationProps) => {
  useEffect(() => {
    if (!show) return;

    const end = Date.now() + 2400;
    let frameId = 0;
    const frame = () => {
      const options = {
        particleCount: 1,
        spread: 42,
        startVelocity: 22,
        gravity: 0.85,
        ticks: 170,
        scalar: 0.8,
        colors: ["#f3b2c2", "#ead8ca", "#f5d9ad", "#f8e8ed"],
      };

      confetti({ ...options, angle: 60, origin: { x: 0 } });
      confetti({ ...options, angle: 120, origin: { x: 1 } });
      if (Date.now() < end) frameId = requestAnimationFrame(frame);
    };

    frame();
    return () => cancelAnimationFrame(frameId);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="text-center px-8 max-w-lg"
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", damping: 15, delay: 0.3 }}
          >
            <motion.div
              className="text-7xl mb-6"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              🌷
            </motion.div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-primary mb-6">
              Hehe, I Had a Feeling! 🤭
            </h1>
            <motion.p
              className="font-body text-xl md:text-2xl text-foreground leading-relaxed mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              A Little Trip Down Memory Lane 🌷
            </motion.p>
            <motion.p
              className="font-body text-lg md:text-xl text-muted-foreground leading-relaxed mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              Before we get to the photos and little surprises, let's go back to
              where this little story began - back in our SMK and pondok days.
            </motion.p>
            <motion.p
              className="font-display text-2xl md:text-3xl italic text-accent mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
            >
              Ready to rewind? ✨
            </motion.p>
            <motion.button
              type="button"
              className="rounded-xl bg-gradient-to-r from-primary to-rose-glow px-8 py-3 font-display text-lg font-bold text-primary-foreground shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onContinue}
            >
              Let's Go Back ♡
            </motion.button>
            <motion.div
              className="mt-8 flex justify-center gap-4 text-4xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2 }}
            >
              {["🌷", "📷", "💌", "✨", "♡"].map((emoji, i) => (
                <motion.span
                  key={i}
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    delay: i * 0.2,
                  }}
                >
                  {emoji}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Celebration;
