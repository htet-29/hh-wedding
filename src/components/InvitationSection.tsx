import { Reveal, RevealItem, Stagger } from "@/components/motion/Reveal";
import { Picture } from "@/components/ui/Picture";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wedding } from "@/data/wedding";
import type { Locale } from "@/types/wedding";

interface InvitationSectionProps {
  readonly locale: Locale;
}

export function InvitationSection({ locale }: InvitationSectionProps) {
  const { couple, portraits, invitation, blessing, ui } = wedding;

  return (
    <section
      id="invitation"
      aria-labelledby="invitation-heading"
      className="section-pad bg-ivory text-teak"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          id="invitation-heading"
          eyebrow={ui.invitationEyebrow[locale]}
          title={ui.invitationTitle[locale]}
        >
          <p
            className={`mx-auto mt-8 max-w-xl font-display text-teak/90 ${
              locale === "en"
                ? "text-xl leading-relaxed italic sm:text-2xl"
                : "text-base leading-[2] sm:text-lg"
            }`}
          >
            {invitation[locale]}
          </p>
        </SectionHeading>

        {/* Bride & Groom portraits paired with their parents' names */}
        <Stagger
          stagger={0.18}
          className="mt-14 grid grid-cols-1 items-start gap-12 sm:mt-16 md:grid-cols-2 md:gap-10 lg:gap-16"
        >
          {portraits.map((entry) => {
            const fullName = entry.role === "bride" ? couple.bride[locale] : couple.groom[locale];
            const { parents } = entry;

            return (
              <RevealItem key={entry.role} className="mx-auto flex w-full max-w-sm flex-col items-center text-center">
                <div className="frame-double w-full max-w-[18.5rem] bg-parchment sm:max-w-[20.5rem]">
                  <Picture
                    id={entry.photo.id}
                    alt={entry.photo.alt[locale]}
                    sizes="(max-width: 640px) 82vw, 330px"
                    imgClassName="block h-auto w-full"
                  />
                </div>

                <p className="eyebrow mt-8 text-crimson">{entry.roleLabel[locale]}</p>

                <h3
                  className={`mt-2 font-display font-medium text-teak ${
                    locale === "en"
                      ? "text-3xl leading-snug sm:text-[2.125rem]"
                      : "text-2xl leading-[1.6] sm:text-[1.75rem]"
                  }`}
                >
                  {fullName}
                </h3>

                <span aria-hidden="true" className="my-4 block h-px w-12 bg-gold/70" />

                {locale === "en" ? (
                  <p className="text-sm leading-relaxed text-taupe sm:text-[0.9375rem]">
                    <span className="block font-display text-base italic text-taupe">{parents.label.en}</span>
                    <span className="mt-1 block font-medium text-teak">
                      {parents.father.en} &amp; {parents.mother.en}
                    </span>
                  </p>
                ) : (
                  <p className="text-sm leading-[1.9] text-taupe sm:text-[0.9375rem]">
                    <span className="block font-medium text-teak">
                      {parents.father.my} နှင့် {parents.mother.my}
                    </span>
                    <span className="mt-1 block text-taupe">{parents.label.my}</span>
                  </p>
                )}
              </RevealItem>
            );
          })}
        </Stagger>

        {/* Blessing statement */}
        <Reveal className="mx-auto mt-16 max-w-2xl sm:mt-20">
          <div className="relative border border-stone bg-rose-wash/45 px-6 py-8 text-center sm:px-12 sm:py-10">
            <span aria-hidden="true" className="pointer-events-none absolute inset-1.5 border border-gold/35" />
            <p
              className={`relative font-display text-teak ${
                locale === "en"
                  ? "text-xl leading-relaxed italic sm:text-2xl"
                  : "text-base leading-[2] sm:text-lg"
              }`}
            >
              “{blessing[locale]}”
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
