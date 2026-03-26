import { motion } from "framer-motion";

export default function HeroBottomBanner() {
  return (
    <div className="relative mt-20 h-74 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute -left-16 -right-16 top-13 h-48 -rotate-2 bg-stone-950"
      />

      <div className="relative z-10 flex h-full items-center justify-center px-6">
        <div className="text-center text-white">
          <p className="text-3xl font-bold uppercase tracking-tight sm:text-4xl">
            La clarté, ça se conçoit.
          </p>

          <p className="mt-4 text-base text-stone-300 sm:text-lg">
            Pas de blabla. Pas de superflu. Juste un site qui travaille pour
            vous.
          </p>
        </div>
      </div>
    </div>
  );
}
