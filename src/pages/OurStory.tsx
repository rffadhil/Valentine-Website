import { motion } from "framer-motion";

const storyBeats = [
  {
    title: "Where It All Began",
    description:
      "Back in our SMK and pondok days, that's where our paths first crossed. Just two people who slowly got to know each other.",
  },
  {
    title: "Little by Little",
    description:
      "From simple conversations to little moments, somehow, you became someone I always enjoy talking to.",
  },
  {
    title: "And the Story Continues",
    description:
      "We graduated in 2024, but the conversations didn't simply end. It's nice how some connections stay, even when life takes us to different places.",
  },
];

interface OurStoryProps {
  onContinue: () => void;
}

const OurStory = ({ onContinue }: OurStoryProps) => (
  <section className="w-full max-w-4xl py-12 sm:py-16">
    <div className="mb-10 text-center sm:mb-12">
      <motion.div
        className="mb-6 text-6xl"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        🌷
      </motion.div>
      <h1 className="mb-5 font-display text-4xl font-bold text-primary md:text-6xl">
        Our Story
      </h1>
      <p className="font-body text-xl leading-relaxed text-foreground/90 md:text-2xl">
        It began back in our SMK and pondok days. ♡
      </p>
    </div>

    <div className="relative mx-auto max-w-3xl">
      <span
        className="absolute bottom-4 left-4 top-4 w-px bg-gradient-to-b from-primary/20 via-primary/50 to-primary/20"
        aria-hidden="true"
      />
      <ol className="relative space-y-5 sm:space-y-7" aria-label="Our story timeline">
        {storyBeats.map((beat, index) => (
          <motion.li
            key={beat.title}
            className="relative pl-12"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 + index * 0.18, ease: "easeOut" }}
          >
            <span
              className="absolute left-0 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-primary/40 bg-background text-sm text-primary shadow-md"
              aria-hidden="true"
            >
              ♡
            </span>
            <article className="rounded-2xl border border-border/70 bg-card/70 p-5 shadow-lg backdrop-blur-sm sm:p-7">
              <p className="mb-2 font-body text-sm tracking-[0.16em] text-accent uppercase">
                Chapter {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="mb-3 font-display text-2xl font-semibold text-primary sm:text-3xl">
                {beat.title}
              </h2>
              <p className="font-body text-lg leading-relaxed text-foreground/90 sm:text-xl">
                {beat.description}
              </p>
            </article>
          </motion.li>
        ))}
      </ol>
    </div>

    <div className="mt-10 text-center sm:mt-12">
      <motion.p
        className="font-display text-2xl italic text-accent sm:text-3xl"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        And that's only the beginning... ✨
      </motion.p>
      <motion.button
        type="button"
        className="mt-6 rounded-xl bg-gradient-to-r from-primary to-rose-glow px-7 py-3 font-display text-lg font-bold text-primary-foreground shadow-lg sm:px-8"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onContinue}
      >
        See Our Little Memories ♡
      </motion.button>
    </div>
  </section>
);

export default OurStory;
