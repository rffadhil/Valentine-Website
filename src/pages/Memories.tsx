import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";
import adventurePhoto from "@/assets/photos/together/1.jpeg";
import moviePhoto from "@/assets/photos/together/2.jpeg";
import jakartaPhoto from "@/assets/photos/together/3.jpeg";
import studyTourPhoto from "@/assets/photos/together/4.jpeg";
import sweetStopPhoto from "@/assets/photos/together/5.jpeg";

interface MemoryPhoto {
  title: string;
  caption: string;
  src: string;
  alt: string;
}

interface MemoriesProps {
  onNext: () => void;
}

const memories: MemoryPhoto[] = [
  {
    title: "A Little Adventure 🎢",
    caption: "That haunted house adventure... what a day!",
    src: adventurePhoto,
    alt: "A shared memory from an adventure together",
  },
  {
    title: "Movie Day 🎬",
    caption: "A movie, a little time together, and a memory to keep.",
    src: moviePhoto,
    alt: "A shared movie day memory",
  },
  {
    title: "On the Way to Jakarta 🚆",
    caption: "The journey was part of the memory too.",
    src: jakartaPhoto,
    alt: "A selfie together on the train to Jakarta",
  },
  {
    title: "Study Tour Days 🚌",
    caption: "A little snapshot from our school days.",
    src: studyTourPhoto,
    alt: "A shared memory from a school trip",
  },
  {
    title: "A Sweet Little Stop 🍦",
    caption: "A little treat after a long day of PKL.",
    src: sweetStopPhoto,
    alt: "A little stop together after a long day",
  },
];

const tilts = [
  "-rotate-[8deg] sm:-rotate-[7deg]",
  "rotate-[4deg] sm:rotate-0",
  "-rotate-[4deg] sm:rotate-[8deg]",
  "rotate-[6deg] sm:-rotate-[7deg]",
  "rotate-0 sm:rotate-[8deg]",
];

const Memories = ({ onNext }: MemoriesProps) => {
  const [selectedPhoto, setSelectedPhoto] = useState<MemoryPhoto | null>(null);

  useEffect(() => {
    if (!selectedPhoto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPhoto(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhoto]);

  return (
    <>
      <section className="mx-auto w-full max-w-6xl px-4 py-10 text-center sm:px-6 sm:py-14">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-5 text-6xl" aria-hidden="true">📷</div>
          <h1 className="mb-4 font-display text-4xl font-bold text-primary md:text-6xl">
            Little Memories
          </h1>
          <p className="font-body text-xl text-foreground/90 md:text-2xl">
            A few moments worth keeping close. ♡
          </p>
        </motion.div>

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-4 items-start gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-6 lg:gap-x-8">
          {memories.map((memory, index) => (
            <motion.button
              key={memory.title}
              type="button"
              className={`group relative col-span-2 mx-auto block w-full max-w-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background ${index === 4 ? "col-start-2 lg:col-start-4" : index === 3 ? "lg:col-start-2" : ""}`}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 + index * 0.1, ease: "easeOut" }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedPhoto(memory)}
              aria-label={`Enlarge photo: ${memory.title}`}
            >
              <span
                className={`relative block rounded-sm bg-[#fffaf4] p-3 pb-5 shadow-[0_14px_35px_-18px_hsl(var(--deep-wine)/0.8)] transition-transform duration-300 group-hover:rotate-0 ${tilts[index]}`}
              >
                <span
                  className="absolute -top-3 left-1/2 z-10 h-7 w-14 -translate-x-1/2 rotate-2 bg-primary/30 shadow-sm"
                  aria-hidden="true"
                />
                <span className="block aspect-[4/5] overflow-hidden bg-secondary/60">
                  <img
                    src={memory.src}
                    alt={memory.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </span>
                <span className="mt-4 block text-center font-display text-xl font-semibold text-[#503b3c]">
                  {memory.title}
                </span>
                <span className="mt-2 block text-center font-body text-lg leading-snug text-[#695557]">
                  {memory.caption}
                </span>
              </span>
              <span
                className="absolute -right-3 -top-3 z-10 rotate-12 text-2xl text-primary drop-shadow-sm"
                aria-hidden="true"
              >
                ✦
              </span>
            </motion.button>
          ))}
        </div>

        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <p className="font-display text-2xl italic text-accent sm:text-3xl">
            Some moments are too sweet to forget. ✨
          </p>
          <motion.button
            type="button"
            className="mt-6 rounded-xl bg-gradient-to-r from-primary to-rose-glow px-7 py-3 font-display text-lg font-bold text-primary-foreground shadow-lg sm:px-8"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
          >
            Next: Just Caca ♡
          </motion.button>
        </motion.div>
      </section>

      {createPortal(
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div
              className="fixed inset-0 z-[60] flex items-center justify-center bg-background/90 p-4 backdrop-blur-md sm:p-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedPhoto(null)}
              role="presentation"
            >
              <motion.div
                className="relative max-h-full max-w-4xl rounded-sm bg-[#fffaf4] p-3 pb-5 shadow-2xl sm:p-5 sm:pb-7"
                initial={{ opacity: 0, scale: 0.92, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 8 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                onClick={(event) => event.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={selectedPhoto.title}
              >
                <button
                  type="button"
                  className="absolute -right-3 -top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-xl text-foreground shadow-lg"
                  onClick={() => setSelectedPhoto(null)}
                  aria-label="Close enlarged photo"
                >
                  ×
                </button>
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  className="max-h-[72vh] w-auto max-w-[86vw] object-contain sm:max-h-[78vh]"
                />
                <p className="mt-4 text-center font-display text-xl font-semibold text-[#503b3c]">
                  {selectedPhoto.title}
                </p>
                <p className="mt-1 text-center font-body text-lg text-[#695557]">
                  {selectedPhoto.caption}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
};

export default Memories;
