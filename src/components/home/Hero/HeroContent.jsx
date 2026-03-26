import { motion } from "framer-motion";
import Button from "../../ui/Button";
import HeroTitle from "./HeroTitle";

export default function HeroContent() {
  return (
    <div className="max-w-3xl">
      <HeroTitle />

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.7,
          delay: 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mt-8 max-w-2xl text-lg leading-8 text-stone-700 xl:text-xl"
      >
        Pour les entreprises qui veulent être prises au sérieux en ligne.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.7,
          delay: 0.6,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mt-10 flex flex-wrap gap-4"
      >
        <Button>Voir mes projets</Button>
        <Button variant="secondary">Demander un devis</Button>
      </motion.div>
    </div>
  );
}
