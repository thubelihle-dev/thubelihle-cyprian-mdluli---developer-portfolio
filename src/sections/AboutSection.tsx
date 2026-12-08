import { Compass, Target } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { personalProfile } from '../data/profile';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-[#e2e4eb] dark:border-white/12 bg-gradient-to-b from-[#fbfcfe] to-[#eff2f9]/55 dark:from-[#10111a] dark:to-[#141622] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="01. About Me"
          title="Building practical software solutions with curiosity and discipline"
          description="Grounded in continuous learning, real-world problem solving, and purposeful digital product design."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Biography Prose */}
          <div className="lg:col-span-7 space-y-5">
            {personalProfile.biography.map((paragraph, index) => (
              <p
                key={index}
                className="text-base sm:text-lg leading-relaxed text-[#2c2f3a] dark:text-[#d0d4e0] max-w-[68ch]"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-6 border-t border-[#e2e4eb] dark:border-white/12">
              <div className="flex items-center gap-2 mb-4">
                <Compass className="h-4 w-4 text-[#5a37d1] dark:text-[#8a63fe]" aria-hidden="true" />
                <h3 className="font-display text-base font-semibold text-[#14161b] dark:text-[#f8f8f8]">
                  Core Technology Interests
                </h3>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {personalProfile.domainInterests.map((interest) => (
                  <div
                    key={interest}
                    className="rounded-xl border border-[#e2e4eb] dark:border-white/12 bg-white dark:bg-[#191a24] px-4 py-3 text-sm font-medium text-[#14161b] dark:text-[#f8f8f8]"
                  >
                    {interest}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Long-Term Ambitions */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#e2e4eb] dark:border-white/12 bg-white dark:bg-[#191a24] p-6 sm:p-8 h-full shadow-ekhaya">
              <div className="flex items-center gap-2 mb-5">
                <Target className="h-4 w-4 text-[#c96200] dark:text-[#fe860f]" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-[#14161b] dark:text-[#f8f8f8]">
                  Long-Term Ambitions
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[#595d69] dark:text-[#9fa4b2] mb-6">
                Areas I am actively working toward as I grow from foundational study into full-scale
                engineering:
              </p>
              <ol className="space-y-4">
                {personalProfile.ambitions.map((ambition, idx) => (
                  <li
                    key={ambition}
                    className="flex items-baseline gap-3 border-b border-[#e2e4eb]/70 dark:border-white/8 pb-3 last:border-none last:pb-0"
                  >
                    <span className="font-mono-tech text-xs font-semibold text-[#5a37d1] dark:text-[#8a63fe] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-[#14161b] dark:text-[#f8f8f8]">
                      {ambition}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
