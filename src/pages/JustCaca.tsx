import { motion } from "framer-motion";

const JustCaca = () => (
  <section className="max-w-2xl px-6 text-center">
    <motion.div
      className="mb-6 text-6xl"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7 }}
    >
      🍬
    </motion.div>
    <h1 className="mb-4 font-display text-4xl font-bold text-primary md:text-6xl">
      Just Caca
    </h1>
    <p className="font-body text-xl text-foreground/90 md:text-2xl">
      A little corner, just for you. ♡
    </p>
  </section>
);

export default JustCaca;
