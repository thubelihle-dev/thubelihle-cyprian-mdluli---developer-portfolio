import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { certificatesList, educationTimeline } from '../data/education';

export function EducationSection() {
  return (
    <section id="education" className="border-t border-[#e2e4eb] dark:border-white/12 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="04. Education & Professional Development"
          title="Academic foundation and continuous technical learning"
          description="Combining formal schooling and university studies with focused technology academy programs and AI literacy."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Editable Education Timeline */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-6">
              <GraduationCap className="h-4 w-4 text-[#5a37d1] dark:text-[#8a63fe]" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-[#14161b] dark:text-[#f8f8f8]">
                Education &amp; Learning Timeline
              </h3>
            </div>

            <ol className="relative space-y-6 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-[#e2e4eb] dark:before:bg-white/12">
              {educationTimeline.map((entry) => (
                <li key={entry.id} className="relative pl-7">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-2 h-3.5 w-3.5 rounded-full border-2 border-[#5a37d1] dark:border-[#8a63fe] bg-[#fbfcfe] dark:bg-[#10111a]"
                  />
                  <div className="rounded-xl border border-[#e2e4eb] dark:border-white/12 bg-white dark:bg-[#191a24] p-5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#595d69] dark:text-[#9fa4b2] mb-1.5">
                      <span>{entry.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.period}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#5a37d1] dark:text-[#8a63fe]">
                        {entry.status}
                      </span>
                    </div>
                    <h4 className="font-display text-base font-semibold text-[#14161b] dark:text-[#f8f8f8]">
                      {entry.institution}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-[#2c2f3a] dark:text-[#d0d4e0]">
                      {entry.program}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#595d69] dark:text-[#9fa4b2]">
                      {entry.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right: Certificates & Credentials */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-6">
              <Award className="h-4 w-4 text-[#c96200] dark:text-[#fe860f]" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-[#14161b] dark:text-[#f8f8f8]">
                Certificates &amp; Programs
              </h3>
            </div>

            <div className="space-y-4">
              {certificatesList.map((cert) => (
                <article
                  key={cert.id}
                  className="rounded-xl border border-[#e2e4eb] dark:border-white/12 bg-white dark:bg-[#191a24] p-5"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#595d69] dark:text-[#9fa4b2] mb-1.5">
                    <span className="font-semibold text-[#5a37d1] dark:text-[#8a63fe]">
                      {cert.issuer}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{cert.completionDate}</span>
                  </div>
                  <h4 className="font-display text-base font-semibold text-[#14161b] dark:text-[#f8f8f8]">
                    {cert.title}
                  </h4>
                  <p className="mt-1.5 text-sm text-[#595d69] dark:text-[#9fa4b2]">
                    {cert.focusArea}
                  </p>
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#5a37d1] dark:text-[#8a63fe] hover:underline"
                    >
                      <span>View Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
