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

const questions = [
  'Can I hold my baby skin to skin today? If not, what needs to happen first?',
  "How will my baby's lines and tubes be kept secure while I hold them?",
  'How long can I hold my baby each time?',
  'What should I wear, and is a kangaroo care garment available in this unit?',
  'Who can I ask for help getting my baby out of the bed and back in?',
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
          <ul className="space-y-3 list-disc pl-5 text-[var(--color-warm-gray-600)]">
            {questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
          <p className="text-sm text-[var(--color-warm-gray-600)] border-t border-[var(--color-warm-gray-100)] pt-6">
            This page is general information, not medical advice. Always follow the guidance of your baby&rsquo;s NICU team.
          </p>
        </div>
      </section>
    </div>
  );
}
