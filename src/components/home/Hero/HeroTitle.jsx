import { motion } from "framer-motion";

const lines = [
  "Des sites",
  "clairs.",
  "Qui donnent",
  "confiance.",
  "Et qui font",
  "le job.",
];

export default function HeroTitle() {
  return (
    <h1 className="text-5xl font-black uppercase leading-[0.95] tracking-tight text-stone-950 sm:text-6xl lg:text-7xl xl:text-8xl">
      {lines.map((line, index) => {
        const isAccent = line === "confiance." || line === "le job.";

        return (
          <div key={line} className="overflow-hidden">
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.8,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={isAccent ? "text-[#7A1F2A]" : ""}
            >
              {line}
            </motion.div>
          </div>
        );
      })}
    </h1>
  );
}
