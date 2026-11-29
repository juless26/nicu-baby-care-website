import { Link } from 'react-router';

// Facts and quotes on this page come from:
// McMillin A, et al. Children. 2024;11(11):1392. doi:10.3390/children11111392
// (open access, CC BY 4.0). Quotes are from the study's Table 3.

const STUDY_URL = 'https://doi.org/10.3390/children11111392';

const parentQuotes = [
  "This is much better than taping the tubes to the chair. Before the nurses struggled for 15 min looking for where to put the different things (lines and tubes).",
  "Before, I was given a gown to put on backwards so that it opened in the front for KC. There were no buttons or snaps and I felt very exposed. I feel a lot less exposed in the Kangarobe, which I like.",
  "The Kangarobe was very comfortable. The biggest difference was with the CPAP. The Kangarobe held the CPAP tubing in place better and my baby could relax and sleep better.",
  "Also, I had a C-section and I like that the Kangarobe does not push on my incision.",
];

const sources = {
  mod: { name: 'March of Dimes', url: 'https://www.marchofdimes.org/find-support/topics/neonatal-intensive-care-unit-nicu/touching-and-holding-your-baby-nicu' },
  aap: { name: 'American Academy of Pediatrics', url: 'https://www.healthychildren.org/English/ages-stages/baby/preemie/Pages/About-Skin-to-Skin-Care.aspx' },
  cc: { name: 'Cleveland Clinic', url: 'https://my.clevelandclinic.org/health/treatments/12578-kangaroo-care' },
};

const questions = [
  {
    q: 'When can I start kangaroo care with my baby, and how often can I do it?',
    why: 'Some babies can be held soon after birth and some need to wait. March of Dimes suggests asking your baby\u2019s providers about both.',
    src: [sources.mod],
  },
  {
    q: 'Can I hold my baby skin to skin while they\u2019re connected to IVs or other equipment?',
    why: 'Kangaroo care is often possible even with NICU equipment attached, and your care team can tell you whether it is right for your baby.',
    src: [sources.mod, sources.cc],
  },
  {
    q: 'How long should I hold my baby each time?',
    why: 'It depends on your baby\u2019s medical needs. March of Dimes notes that research suggests at least one hour at a time is best.',
    src: [sources.mod, sources.cc],
  },
  {
    q: 'What should I wear when I hold my baby skin to skin?',
    why: 'Clothing that opens down the front makes it easier to hold your baby against your bare chest.',
    src: [sources.aap, sources.cc],
  },
  {
    q: 'Can my partner or another family member do kangaroo care too?',
    why: 'Both parents can give skin-to-skin care, and other family members may be able to as well.',
    src: [sources.aap, sources.cc],
  },
  {
    q: 'If my baby isn\u2019t ready to be held, how else can I comfort them?',
    why: 'Gentle, still touch such as a \u201chand hug\u201d can comfort babies who are too sick to be held.',
    src: [sources.mod],
  },
];

export function ForParentsPage() {
  return (
    <div className="bg-white">
      <section className="bg-[var(--color-cream)] py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-5 lg:px-[60px] space-y-6">
          <p className="text-xs font-normal uppercase tracking-[0.1em] text-[var(--color-primary-deep-teal)]">
            For parents
          </p>
          <h1>Holding your baby in the NICU</h1>
          <p className="text-lg text-[var(--color-warm-gray-600)]">
            Wires, tubes and monitors can make it feel impossible to hold your baby. For many families it is possible, with help from your care team.
          </p>
        </div>
      </section>

      <section id="kangaroo-care" className="py-16 md:py-20 scroll-mt-24">
        <div className="max-w-3xl mx-auto px-5 lg:px-[60px] space-y-6">
          <h2>Kangaroo care, explained</h2>
          <p className="text-[var(--color-warm-gray-600)]">
            Kangaroo care means holding your baby skin to skin on your chest. Research over more than 40 years links it to better bonding, weight gain, steadier breathing and heart rate, and lower stress for both baby and parent. A review of 31 trials with 15,559 babies found that, compared with usual care, kangaroo care lowered the risk of death during the birth hospital stay.
          </p>
          <p className="text-[var(--color-warm-gray-600)]">
            It can be harder when a baby needs breathing support, feeding tubes or IV lines. In many NICUs these are taped to the parent or the chair, which can come loose. The Kangarobe&trade; is a robe-like garment made to hold those lines in place while you hold your baby.
          </p>
          <p className="text-sm text-[var(--color-warm-gray-600)]">
            Source: summarized from the introduction of{' '}
            <a href={STUDY_URL} target="_blank" rel="noopener noreferrer" className="underline">McMillin et al., <em>Children</em>, 2024</a>, which cites the original research.
          </p>
        </div>
      </section>

      <section id="parent-voices" className="py-16 md:py-20 bg-[var(--color-warm-gray-50)] scroll-mt-24">
        <div className="max-w-5xl mx-auto px-5 lg:px-[60px] space-y-10">
          <h2 className="max-w-3xl">What parents told us</h2>
          <p className="text-[var(--color-warm-gray-600)] max-w-3xl">
            Twenty-five families used the Kangarobe in a Level IV NICU as part of a published study. Here is some of what parents said.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {parentQuotes.map((quote) => (
              <figure key={quote} className="bg-white border border-[var(--color-warm-gray-100)] p-8">
                <blockquote className="text-[var(--color-warm-gray-900)] leading-relaxed">&ldquo;{quote}&rdquo;</blockquote>
                <figcaption className="mt-4 text-sm text-[var(--color-warm-gray-600)]">Parent in the study</figcaption>
              </figure>
            ))}
          </div>
          <p className="text-sm text-[var(--color-warm-gray-600)]">
            Quotes from{' '}
            <a href={STUDY_URL} target="_blank" rel="noopener noreferrer" className="underline">McMillin et al., <em>Children</em>, 2024</a>, Table 3.{' '}
            <Link to="/evidence" className="underline">See the full results</Link>.
          </p>
        </div>
      </section>

      <section id="questions" className="py-16 md:py-20 scroll-mt-24">
        <div className="max-w-3xl mx-auto px-5 lg:px-[60px] space-y-6">
          <h2>Questions to ask your care team</h2>
          <p className="text-[var(--color-warm-gray-600)]">
            These questions are based on guidance for NICU parents from the organizations linked under each one.
          </p>
          <ol className="space-y-6">
            {questions.map((item, i) => (
              <li key={item.q} className="grid grid-cols-[2rem_1fr] gap-x-2">
                <span className="[font-family:Georgia,serif] text-xl text-[var(--color-primary-deep-teal)]">{i + 1}.</span>
                <div className="space-y-1">
                  <p className="text-[var(--color-warm-gray-900)] font-medium">{item.q}</p>
                  <p className="text-sm text-[var(--color-warm-gray-600)]">{item.why}</p>
                  <p className="text-xs text-[var(--color-warm-gray-600)]">
                    Source:{' '}
                    {item.src.map((src, j) => (
                      <span key={src.url}>
                        {j > 0 && ' \u00b7 '}
                        <a href={src.url} target="_blank" rel="noopener noreferrer" className="underline">{src.name}</a>
                      </span>
                    ))}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="text-sm text-[var(--color-warm-gray-600)] border-t border-[var(--color-warm-gray-100)] pt-6">
            This page is general information, not medical advice. Always follow the guidance of your baby&rsquo;s NICU team.
          </p>
        </div>
      </section>
    </div>
  );
}
