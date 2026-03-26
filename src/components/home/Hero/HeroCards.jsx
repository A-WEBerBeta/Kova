function ProjectCard() {
  return (
    <article className="w-full max-w-105 border border-stone-200 bg-stone-50/95 shadow-[0_20px_60px_rgba(28,25,23,0.08)] backdrop-blur-sm">
      <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-600">
          Projet récent
        </span>

        <div className="flex gap-2">
          <span className="h-2 w-2 rounded-full bg-stone-300" />
          <span className="h-2 w-2 rounded-full bg-stone-300" />
          <span className="h-2 w-2 rounded-full bg-stone-300" />
        </div>
      </div>

      <div className="space-y-4 px-6 py-6">
        <h2 className="text-4xl font-semibold leading-tight text-stone-950">
          Site vitrine
          <br />
          Artisan électricien
        </h2>

        <p className="text-lg text-stone-600">Design sur-mesure • Responsive</p>

        <button className="mt-2 bg-stone-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-[#7A1F2A]">
          Voir le projet
        </button>
      </div>
    </article>
  );
}

function StatCard() {
  return (
    <article className="w-65 border border-stone-200 bg-white px-6 py-5 shadow-[0_20px_50px_rgba(28,25,23,0.08)]">
      <p className="text-sm text-stone-600">Visiteurs le mois dernier</p>
      <p className="mt-3 text-5xl font-semibold text-stone-950">12.5K</p>
      <p className="mt-2 text-base font-medium text-[#7A1F2A]">
        +37% ce trimestre
      </p>
    </article>
  );
}

function ObjectiveCard() {
  return (
    <article className="w-80 border border-stone-200 bg-white px-6 py-5 shadow-[0_20px_50px_rgba(28,25,23,0.08)]">
      <p className="text-sm text-stone-600">Objectif</p>
      <p className="mt-3 text-xl font-medium leading-relaxed text-stone-950">
        Une présence en ligne plus claire, plus crédible, plus pro.
      </p>
    </article>
  );
}

export default function HeroCards() {
  return (
    <div className="relative z-10 h-full">
      <div className="absolute right-28 top-16">
        <ProjectCard />
      </div>

      <div className="absolute right-0 top-82.5">
        <StatCard />
      </div>

      <div className="absolute right-12 top-117.5">
        <ObjectiveCard />
      </div>
    </div>
  );
}
