import { SectionHeader } from '../components/SectionHeader';
import { developmentJourney } from '../data/journey';

export function JourneySection() {
  return (
    <section
      id="journey"
      className="border-t border-[#e2e4eb] dark:border-white/12 bg-gradient-to-b from-[#fbfcfe] to-[#eff2f9]/55 dark:from-[#10111a] dark:to-[#141622] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="05. Development Journey"
          title="From early curiosity to building structured software"
          description="Key milestones tracing steady progression from beginner syntax exercises toward multi-module product design."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {developmentJourney.map((milestone) => (
            <article
              key={milestone.id}
              className="rounded-2xl border border-[#e2e4eb] dark:border-white/12 bg-white dark:bg-[#191a24] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs mb-3">
                  <span className="font-mono-tech font-semibold text-[#5a37d1] dark:text-[#8a63fe]">
                    {milestone.stage}
                  </span>
                  <span className="text-[#595d69] dark:text-[#9fa4b2]">{milestone.timeframe}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#14161b] dark:text-[#f8f8f8]">
                  {milestone.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#595d69] dark:text-[#9fa4b2]">
                  {milestone.description}
                </p>
              </div>

              <ul className="mt-5 pt-4 border-t border-[#e2e4eb] dark:border-white/12 space-y-2 text-xs text-[#595d69] dark:text-[#9fa4b2]">
                {milestone.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#5a37d1] dark:bg-[#fe860f] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
