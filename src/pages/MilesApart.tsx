/** @format */

import { motion } from "framer-motion";

interface MilesApartProps {
  onNext: () => void;
}

interface PlaceCardProps {
  location: string;
  icon: string;
  tone: string;
  delay: number;
}

const PlaceCard = ({ location, icon, tone, delay }: PlaceCardProps) => (
  <motion.article
    className="relative z-10 rounded-[1.75rem] border border-primary/25 bg-card/75 p-4 shadow-[0_20px_60px_-28px_hsl(var(--primary)/0.55)] backdrop-blur-md sm:p-5"
    initial={{ opacity: 0, y: 24, scale: 0.96 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.65, delay, ease: "easeOut" }}
  >
    <div
      className={`relative isolate flex h-36 items-center justify-center overflow-hidden rounded-[1.25rem] bg-gradient-to-br ${tone} sm:h-40`}
    >
      <span
        className="absolute left-[18%] top-5 h-2 w-2 rounded-full bg-cream/80 shadow-[0_0_12px_hsl(var(--cream)/0.8)]"
        aria-hidden="true"
      />
      <span
        className="absolute right-[22%] top-9 h-1.5 w-1.5 rounded-full bg-cream/70 shadow-[0_0_10px_hsl(var(--cream)/0.8)]"
        aria-hidden="true"
      />
      <span
        className="absolute left-[32%] top-12 h-1 w-1 rounded-full bg-cream/60"
        aria-hidden="true"
      />
      <span
        className="absolute -bottom-9 -left-3 h-24 w-[65%] -rotate-6 rounded-[50%] bg-background/30 blur-[1px]"
        aria-hidden="true"
      />
      <span
        className="absolute -bottom-11 -right-4 h-28 w-[70%] rotate-6 rounded-[50%] bg-background/45 blur-[1px]"
        aria-hidden="true"
      />
      <motion.span
        className="relative z-10 grid h-20 w-20 place-items-center rounded-full border border-cream/25 bg-background/25 text-5xl shadow-[0_0_36px_hsl(var(--primary)/0.25)] backdrop-blur-sm sm:h-24 sm:w-24 sm:text-6xl"
        animate={{ y: [0, -5, 0] }}
        transition={{
          duration: 4.5,
          delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        aria-hidden="true"
      >
        {icon}
      </motion.span>
    </div>
    <h2 className="mt-4 font-display text-xl font-semibold text-foreground sm:text-2xl">
      {location}
    </h2>
  </motion.article>
);

const RouteConnector = () => (
  <div className="relative z-0 mx-auto flex h-20 w-16 items-center justify-center sm:h-40 sm:w-48">
    <svg
      className="h-full w-full overflow-visible sm:hidden"
      viewBox="0 0 100 200"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <filter
          id="route-glow-mobile"
          x="-100%"
          y="-20%"
          width="300%"
          height="140%"
        >
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <motion.path
        d="M50 0 C12 55 88 145 50 200"
        stroke="hsl(var(--blush))"
        strokeWidth="2"
        strokeDasharray="5 8"
        strokeLinecap="round"
        filter="url(#route-glow-mobile)"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: [0.55, 1, 0.55] }}
        transition={{
          pathLength: { duration: 1.4, delay: 0.35 },
          opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" },
        }}
      />
      <circle cx="50" cy="5" r="4" fill="hsl(var(--gold-light))" />
      <circle cx="50" cy="195" r="4" fill="hsl(var(--blush))" />
    </svg>

    <svg
      className="hidden h-full w-full overflow-visible sm:block"
      viewBox="0 0 240 160"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <filter
          id="route-glow-desktop"
          x="-20%"
          y="-100%"
          width="140%"
          height="300%"
        >
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <motion.path
        d="M0 80 C58 8 182 152 240 80"
        stroke="hsl(var(--blush))"
        strokeWidth="2"
        strokeDasharray="5 8"
        strokeLinecap="round"
        filter="url(#route-glow-desktop)"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: [0.55, 1, 0.55] }}
        transition={{
          pathLength: { duration: 1.4, delay: 0.35 },
          opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" },
        }}
      />
      <circle cx="6" cy="80" r="5" fill="hsl(var(--gold-light))" />
      <circle cx="234" cy="80" r="5" fill="hsl(var(--blush))" />
    </svg>
    <motion.span
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-accent sm:text-2xl"
      animate={{
        scale: [0.9, 1.12, 0.9],
        opacity: [0.7, 1, 0.7],
        rotate: [0, 12, 0],
      }}
      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      ✦
    </motion.span>
  </div>
);

const MilesApart = ({ onNext }: MilesApartProps) => (
  <section className="mx-auto w-full max-w-5xl px-4 py-10 text-center sm:px-6 sm:py-14">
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
        🌙
      </motion.div>
      <h1 className="mb-4 font-display text-4xl font-bold text-primary md:text-6xl">
        Miles Apart 🌙
      </h1>
      <p className="font-body text-xl text-foreground/90 md:text-2xl">
        Different places, same little sky. ♡
      </p>
    </motion.header>

    <div className="relative mx-auto mt-10 max-w-4xl sm:mt-14">
      <motion.span
        className="pointer-events-none absolute -left-2 top-8 hidden text-2xl text-primary/80 sm:block"
        animate={{ opacity: [0.35, 1, 0.35], scale: [0.8, 1, 0.8] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        ✧
      </motion.span>
      <motion.span
        className="pointer-events-none absolute -right-2 bottom-12 hidden text-xl text-accent sm:block"
        animate={{ opacity: [0.4, 1, 0.4], rotate: [0, 30, 0] }}
        transition={{
          duration: 4,
          delay: 0.7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        aria-hidden="true"
      >
        ✦
      </motion.span>

      <div className="grid grid-cols-1 items-center gap-y-3 sm:grid-cols-[minmax(0,1fr)_12rem_minmax(0,1fr)] sm:gap-y-0">
        <PlaceCard
          location="Bogor - Api 🔥"
          icon="🔥"
          tone="from-[#5a2939] via-[#41233d] to-[#29213a]"
          delay={0.2}
        />
        <RouteConnector />
        <PlaceCard
          location="Magelang - Caca 🍬"
          icon="🍬"
          tone="from-[#49304e] via-[#382843] to-[#29213a]"
          delay={0.45}
        />
      </div>
    </div>

    <motion.p
      className="mx-auto mt-8 max-w-3xl font-body text-lg leading-relaxed text-foreground/90 sm:mt-10 sm:text-xl"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.75 }}
    >
      Somewhere between Bogor and Magelang, we&apos;re each making our own
      little memories. Even from different places, it&apos;s nice knowing
      there&apos;s someone I can still share stories with.
    </motion.p>

    <motion.div
      className="mx-auto mt-6 inline-flex max-w-full items-center gap-3 rounded-full border border-primary/25 bg-card/65 px-5 py-3 shadow-lg backdrop-blur-sm sm:mt-8 sm:px-7"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.95 }}
    >
      <motion.span
        animate={{ y: [0, -3, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        💌
      </motion.span>
      <p className="font-display text-base italic text-accent sm:text-xl">
        Sending a little hello across the miles.
      </p>
    </motion.div>

    <motion.div
      className="mt-10"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.1 }}
    >
      <motion.button
        type="button"
        className="rounded-xl bg-gradient-to-r from-primary to-rose-glow px-7 py-3 font-display text-lg font-bold text-primary-foreground shadow-lg sm:px-8"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onNext}
      >
        Next: A Little Letter ♡
      </motion.button>
    </motion.div>
  </section>
);

export default MilesApart;
