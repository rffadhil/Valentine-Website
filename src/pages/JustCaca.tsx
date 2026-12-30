import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";
import photo01 from "@/assets/photos/caca/caca (1).jpeg";
import photo02 from "@/assets/photos/caca/caca (2).jpeg";
import photo03 from "@/assets/photos/caca/caca (3).jpeg";
import photo04 from "@/assets/photos/caca/caca (4).jpeg";
import photo05 from "@/assets/photos/caca/caca (5).jpeg";
import photo06 from "@/assets/photos/caca/caca (6).jpeg";
import photo07 from "@/assets/photos/caca/caca (7).jpeg";
import photo08 from "@/assets/photos/caca/caca (8).jpeg";
import photo09 from "@/assets/photos/caca/caca (9).jpeg";
import photo10 from "@/assets/photos/caca/caca (10).jpeg";
import photo11 from "@/assets/photos/caca/caca (11).jpeg";
import photo12 from "@/assets/photos/caca/caca (12).jpeg";
import photo13 from "@/assets/photos/caca/caca (13).jpeg";
import photo14 from "@/assets/photos/caca/caca (14).jpeg";
import photo15 from "@/assets/photos/caca/caca (15).jpeg";
import photo16 from "@/assets/photos/caca/caca (16).jpeg";
import photo17 from "@/assets/photos/caca/caca (17).jpeg";

interface PhotoSlot {
  number: number;
  src?: string;
  rotation: number;
  size: string;
  aspect: string;
  offset: string;
  decoration: string;
}

interface JustCacaProps {
  onNext: () => void;
}

const photos: PhotoSlot[] = [
  { number: 1, src: photo01, rotation: -5, size: "lg:w-52", aspect: "aspect-[4/5]", offset: "sm:mt-5", decoration: "♡" },
  { number: 2, src: photo02, rotation: 4, size: "lg:w-56", aspect: "aspect-[5/4]", offset: "sm:mt-12", decoration: "✦" },
  { number: 3, src: photo03, rotation: -2, size: "lg:w-48", aspect: "aspect-[4/5]", offset: "sm:mt-1", decoration: "🎀" },
  { number: 4, src: photo04, rotation: 6, size: "lg:w-56", aspect: "aspect-[5/4]", offset: "sm:mt-9", decoration: "♡" },
  { number: 5, src: photo05, rotation: -4, size: "lg:w-52", aspect: "aspect-[4/5]", offset: "sm:mt-3", decoration: "✧" },
  { number: 6, src: photo06, rotation: 3, size: "lg:w-48", aspect: "aspect-[5/4]", offset: "sm:mt-14", decoration: "♡" },
  { number: 7, src: photo07, rotation: -6, size: "lg:w-56", aspect: "aspect-[4/5]", offset: "sm:mt-2", decoration: "✦" },
  { number: 8, src: photo08, rotation: 5, size: "lg:w-52", aspect: "aspect-[5/4]", offset: "sm:mt-10", decoration: "🎀" },
  { number: 9, src: photo09, rotation: -3, size: "lg:w-48", aspect: "aspect-[4/5]", offset: "sm:mt-0", decoration: "♡" },
  { number: 10, src: photo10, rotation: 4, size: "lg:w-56", aspect: "aspect-[5/4]", offset: "sm:mt-8", decoration: "✧" },
  { number: 11, src: photo11, rotation: -5, size: "lg:w-52", aspect: "aspect-[4/5]", offset: "sm:mt-14", decoration: "♡" },
  { number: 12, src: photo12, rotation: 3, size: "lg:w-48", aspect: "aspect-[5/4]", offset: "sm:mt-2", decoration: "✦" },
  { number: 13, src: photo13, rotation: -2, size: "lg:w-56", aspect: "aspect-[4/5]", offset: "sm:mt-8", decoration: "🎀" },
  { number: 14, src: photo14, rotation: 6, size: "lg:w-52", aspect: "aspect-[5/4]", offset: "sm:mt-1", decoration: "♡" },
  { number: 15, src: photo15, rotation: -4, size: "lg:w-48", aspect: "aspect-[4/5]", offset: "sm:mt-12", decoration: "✧" },
  { number: 16, src: photo16, rotation: 2, size: "lg:w-56", aspect: "aspect-[5/4]", offset: "sm:mt-4", decoration: "♡" },
  { number: 17, src: photo17, rotation: -6, size: "lg:w-52", aspect: "aspect-[4/5]", offset: "sm:mt-10", decoration: "✦" },
];

const JustCaca = ({ onNext }: JustCacaProps) => {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoSlot | null>(null);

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
      <section className="mx-auto w-full max-w-7xl px-4 py-10 text-center sm:px-6 sm:py-14">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-4 text-5xl" aria-hidden="true">🍬</div>
          <p className="mb-2 font-body text-sm uppercase tracking-[0.3em] text-accent">
            A scrapbook of little moments
          </p>
          <h1 className="mb-4 font-display text-4xl font-bold text-primary md:text-6xl">
            Just Caca
          </h1>
          <p className="font-body text-xl text-foreground/90 md:text-2xl">
            A little corner, just for you. ♡
          </p>
        </motion.header>

        <div className="relative mx-auto mt-12 max-w-6xl">
          <span className="pointer-events-none absolute -left-2 top-10 hidden -rotate-12 text-3xl text-primary/80 sm:block" aria-hidden="true">♡</span>
          <span className="pointer-events-none absolute -right-1 top-28 hidden rotate-12 text-2xl text-accent sm:block" aria-hidden="true">✦</span>
          <span className="pointer-events-none absolute -bottom-4 left-1/4 hidden -rotate-6 text-2xl sm:block" aria-hidden="true">🎀</span>

          <div className="flex flex-wrap items-start justify-center gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10">
            {photos.map((photo, index) => {
              const entrance = [
                { x: -34, y: 28 },
                { x: 30, y: -24 },
                { x: -18, y: -32 },
                { x: 26, y: 34 },
              ][index % 4];

              return (
                <motion.div
                  key={photo.number}
                  className={`w-[calc(50%-0.5rem)] max-w-[13rem] sm:w-[calc(33.333%-1rem)] sm:max-w-[15rem] ${photo.size} ${photo.offset}`}
                  initial={{ opacity: 0, ...entrance }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.12 + index * 0.075, ease: "easeOut" }}
                >
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 4.5 + (index % 4) * 0.6,
                      delay: 0.8 + (index % 5) * 0.25,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <motion.button
                      type="button"
                      className="group relative block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                      style={{ rotate: photo.rotation }}
                      whileHover={{ scale: 1.045, rotate: 0, zIndex: 20 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                      onClick={() => photo.src && setSelectedPhoto(photo)}
                      disabled={!photo.src}
                      aria-label={photo.src ? `Enlarge Caca's photo ${photo.number}` : `Photo slot ${photo.number}, ready for a photo`}
                    >
                      <span className="relative block rounded-sm bg-[#fffaf4] p-2.5 pb-4 shadow-[0_14px_35px_-18px_hsl(var(--deep-wine)/0.85)] sm:p-3 sm:pb-5">
                        <span
                          className="absolute -top-2.5 left-1/2 z-10 h-6 w-12 -translate-x-1/2 rotate-2 bg-primary/30 shadow-sm sm:-top-3 sm:h-7 sm:w-14"
                          aria-hidden="true"
                        />
                        <span className={`relative flex ${photo.aspect} items-center justify-center overflow-hidden bg-secondary/60`}>
                          {photo.src ? (
                            <img
                              src={photo.src}
                              alt={`Caca — memory ${photo.number}`}
                              loading={index < 4 ? "eager" : "lazy"}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          ) : (
                            <span className="flex h-full w-full flex-col items-center justify-center border border-dashed border-primary/30 bg-[#f7e9e9] px-2 text-center text-[#805d64]">
                              <span className="text-2xl" aria-hidden="true">♡</span>
                              <span className="mt-1 font-display text-sm font-semibold">Add photo {photo.number}</span>
                              <span className="mt-0.5 font-body text-xs">Caca's memory</span>
                            </span>
                          )}
                        </span>
                        <span className="mt-3 block text-center font-display text-base font-semibold text-[#503b3c] sm:mt-4 sm:text-lg">
                          {photo.src ? `A little moment #${String(photo.number).padStart(2, "0")}` : `Photo slot #${String(photo.number).padStart(2, "0")}`}
                        </span>
                      </span>
                      <span className="pointer-events-none absolute -right-2 -top-3 z-10 rotate-12 text-xl text-primary drop-shadow-sm sm:-right-3 sm:-top-3 sm:text-2xl" aria-hidden="true">
                        {photo.decoration}
                      </span>
                    </motion.button>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.footer
          className="mt-16"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p className="font-display text-xl italic text-accent sm:text-2xl">
            A little collection of someone special. ♡
          </p>
          <motion.button
            type="button"
            className="mt-6 rounded-xl bg-gradient-to-r from-primary to-rose-glow px-7 py-3 font-display text-lg font-bold text-primary-foreground shadow-lg sm:px-8"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
          >
            Next: Miles Apart ♡
          </motion.button>
        </motion.footer>
      </section>

      {createPortal(
        <AnimatePresence>
          {selectedPhoto?.src && (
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
                className="relative flex max-h-[calc(100dvh-2rem)] w-fit max-w-[calc(100vw-2rem)] flex-col items-center overflow-hidden rounded-sm bg-[#fffaf4] p-3 pb-5 shadow-2xl sm:max-w-4xl sm:p-5 sm:pb-7"
                initial={{ opacity: 0, scale: 0.92, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 8 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                onClick={(event) => event.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={`Caca's photo ${selectedPhoto.number}`}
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
                  alt={`Caca — memory ${selectedPhoto.number}`}
                  className="block max-h-[calc(100dvh-10rem)] max-w-full object-contain"
                />
                <p className="mt-4 text-center font-display text-xl font-semibold text-[#503b3c]">
                  A little moment #{String(selectedPhoto.number).padStart(2, "0")}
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

export default JustCaca;
