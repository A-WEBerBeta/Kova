import { motion } from "framer-motion";

export default function HeroBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.9,
        delay: 0.2,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="mb-8 inline-flex items-center border border-stone-300 px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-stone-700"
    >
      Création de sites web • Verdun & Meuse
    </motion.div>
  );
}
