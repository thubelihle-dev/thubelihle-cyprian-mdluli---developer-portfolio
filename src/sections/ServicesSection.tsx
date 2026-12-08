import { SectionHeader } from '../components/SectionHeader';
import { servicesAndInterests } from '../data/services';

export function ServicesSection() {
  const practicalCapabilities = servicesAndInterests.filter(
    (item) => item.classification === 'Current Practical Capability'
  );
  const growthFocus = servicesAndInterests.filter(
    (item) => item.classification === 'Active Learning & Growth Focus'
  );

  return (
    <section id="services" className="border-t border-[#e2e4eb] dark:border-white/12 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="06. Services & Development Interests"
          title="Where I contribute today and where I am growing"
          description="Clearly distinguishing foundational web and interface capabilities I practice now from deeper engineering domains I am actively developing."
        />

        <div className="space-y-12">
          <div>
            <h3 className="font-display text-base font-semibold text-[#14161b] dark:text-[#f8f8f8] mb-4">
              Current Practical Capabilities
            </h3>
            <div className="grid gap-5 md:grid-cols-2">
              {practicalCapabilities.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[#5a37d1]/25 dark:border-[#8a63fe]/30 bg-white dark:bg-[#191a24] p-6"
                >
                  <p className="text-xs font-semibold text-[#5a37d1] dark:text-[#8a63fe] mb-2">
                    {item.classification}
                  </p>
                  <h4 className="font-display text-lg font-semibold text-[#14161b] dark:text-[#f8f8f8]">
                    {item.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#595d69] dark:text-[#9fa4b2]">
                    {item.description}
                  </p>
                  <p className="mt-4 pt-3 border-t border-[#e2e4eb]/70 dark:border-white/8 text-xs text-[#595d69] dark:text-[#9fa4b2]">
                    {item.tools.join(' · ')}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-[#14161b] dark:text-[#f8f8f8] mb-4">
              Active Learning &amp; Professional Growth Interests
            </h3>
            <div className="grid gap-5 md:grid-cols-2">
              {growthFocus.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[#e2e4eb] dark:border-white/12 bg-white dark:bg-[#191a24] p-6"
                >
                  <p className="text-xs font-medium text-[#c96200] dark:text-[#fe860f] mb-2">
                    {item.classification}
                  </p>
                  <h4 className="font-display text-lg font-semibold text-[#14161b] dark:text-[#f8f8f8]">
                    {item.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#595d69] dark:text-[#9fa4b2]">
                    {item.description}
                  </p>
                  <p className="mt-4 pt-3 border-t border-[#e2e4eb]/70 dark:border-white/8 text-xs text-[#595d69] dark:text-[#9fa4b2]">
                    {item.tools.join(' · ')}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
