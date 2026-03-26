import HeroCards from "./HeroCards";

export default function HeroVisual() {
  return (
    <div className="relative min-h-156">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#d6d3d11f_1px,transparent_1px),linear-gradient(to_bottom,#d6d3d11f_1px,transparent_1px)] bg-size-[48px_48px]" />

      <div className="relative ml-auto h-full w-full max-w-xl">
        <div className="absolute right-40 top-20 h-80 w-82 border border-stone-200/80 bg-white/30" />
        <div className="absolute right-28 top-28 h-80 w-82 border border-stone-200/80 bg-white/40 shadow-sm" />
        <div className="absolute right-16 top-36 h-80 w-82 border border-stone-200 bg-white/70 shadow-md" />

        <HeroCards />
      </div>
    </div>
  );
}
