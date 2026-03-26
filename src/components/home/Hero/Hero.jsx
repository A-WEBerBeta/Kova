import HeroBadge from "./HeroBadge";
import HeroBottomBanner from "./HeroBottomBanner";
import HeroContent from "./HeroContent";
import HeroVisual from "./HeroVisual";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-stone-50 pt-12">
      <div className="mx-auto w-full max-w-screen-2xl px-6 lg:px-10 2xl:px-16">
        <div className="grid items-start gap-12 xl:gap-16 lg:grid-cols-[1.1fr_0.9fr] xl:grid-cols-[1.15fr_0.85fr]">
          <div className="pt-8">
            <HeroBadge />
            <HeroContent />
          </div>

          <HeroVisual />
        </div>
      </div>

      <HeroBottomBanner />
    </section>
  );
}
