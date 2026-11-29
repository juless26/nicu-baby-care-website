import { Link } from 'react-router';

// Every number and finding on this page comes from:
// McMillin A, Presser Aiden A, Sherman JP, Crystal RA, Rhine WD.
// Reimagining Kangaroo Care for Preterm Infants: A Novel Garment for Safe and
// Comfortable Bonding. Children. 2024;11(11):1392. doi:10.3390/children11111392
// Do not add results that are not in a published source.

const STUDY_URL = 'https://doi.org/10.3390/children11111392';

const atAGlance = [
  { term: 'Study type', value: 'Feasibility study with parent and nurse surveys (5-point scale). Not a randomized trial.' },
  { term: 'Setting', value: "Level IV NICU, Lucile Packard Children's Hospital Stanford" },
  { term: 'Dates', value: 'September 1, 2021 to August 31, 2023' },
  { term: 'Participants', value: '25 infant-parent pairs (23 mothers, 2 fathers)' },
  { term: 'Infants', value: 'Average corrected gestational age 33 weeks (range 25 to 42). Average weight 1.145 kg (range 0.64 to 3.56 kg). 19 on CPAP and 6 on high-flow nasal cannula. All had gastric tubes, and 6 had IV lines.' },
  { term: 'Ethics', value: 'Approved by the Stanford University Institutional Review Board (protocol 60251). Informed consent was obtained from all parents and nurses.' },
  { term: 'Funding', value: 'The Consortium for Technology & Innovation in Pediatrics and the UCSF-Stanford Pediatric Device Consortium' },
];

const surveys = [
  {
    group: 'Parents (25)',
    rows: [
      { label: 'More comfortable way to hold my baby', positive: 80, negative: 0 },
      { label: 'Lines and tubes feel more secure', positive: 76, negative: 8 },
      { label: 'Easier than other methods', positive: 72, negative: 0 },
      { label: 'Saves time when setting up', positive: 40, negative: 8 },
    ],
  },
  {
    group: 'Nurses (25)',
    rows: [
      { label: 'Parent seems more comfortable', positive: 80, negative: 0 },
      { label: 'Lines and tubes feel more secure', positive: 72, negative: 12 },
      { label: 'Easier than other methods', positive: 64, negative: 12 },
      { label: 'Saves time when setting up', positive: 60, negative: 0 },
    ],
  },
];

function SurveyBar({ positive, negative }: { positive: number; negative: number }) {
  const neutral = 100 - positive - negative;
  return (
    <div className="flex h-2.5 w-full overflow-hidden bg-[var(--color-warm-gray-100)]" aria-hidden="true">
      <div style={{ width: `${positive}%` }} className="bg-[var(--color-primary-deep-teal)]" />
      <div style={{ width: `${neutral}%` }} className="bg-[var(--color-warm-gray-100)]" />
      <div style={{ width: `${negative}%` }} className="bg-[var(--color-error)]" />
    </div>
  );
}

export function EvidencePage() {
  return (
    <div className="bg-white">
      <section className="bg-[var(--color-cream)] py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-5 lg:px-[60px] space-y-6">
          <p className="text-xs font-normal uppercase tracking-[0.1em] text-[var(--color-primary-deep-teal)]">
            For clinicians and purchasers
          </p>
          <h1>Evidence &amp; safety</h1>
          <p className="text-lg text-[var(--color-warm-gray-600)] max-w-2xl">
            The Kangarobe&trade; was evaluated in a feasibility study in a Level IV NICU and published in the peer-reviewed journal <em>Children</em> in November 2024. This page summarizes what the study found, including its limits. The Kangarobe is the first product NICU Baby Care supports; evidence for future products will be added here as it becomes available.
          </p>
          <a
            href={STUDY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 rounded font-medium bg-[var(--color-primary-deep-teal)] text-white hover:bg-[var(--color-primary-deep-teal-hover)] transition-colors"
          >
            Read the full study
          </a>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-5 lg:px-[60px] space-y-6">
          <h2>What the Kangarobe is</h2>
          <p className="text-[var(--color-warm-gray-600)] max-w-3xl">
            A soft, full-coverage garment worn by the parent during kangaroo care. It is made of machine-washable 60% cotton and 40% polyester and comes in one size that fits most. A belt supports the baby. Snaps and loops across the shoulders and chest hold disposable, single-use Velcro&reg; wraps that secure respiratory, feeding and vascular lines. It is designed for low- and high-flow nasal cannula, CPAP and ventilator tubing. A vertical access window lets nurses perform heel sticks and assessments without interrupting kangaroo care.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[var(--color-warm-gray-50)]">
        <div className="max-w-4xl mx-auto px-5 lg:px-[60px] space-y-8">
          <h2>The study at a glance</h2>
          <dl className="divide-y divide-[var(--color-warm-gray-100)] border-y border-[var(--color-warm-gray-100)]">
            {atAGlance.map((item) => (
              <div key={item.term} className="grid md:grid-cols-4 gap-2 md:gap-6 py-4">
                <dt className="font-semibold text-[var(--color-warm-gray-900)]">{item.term}</dt>
                <dd className="md:col-span-3 text-[var(--color-warm-gray-600)]">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="results" className="py-16 md:py-20 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-5 lg:px-[60px] space-y-10">
          <h2>Results</h2>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="border border-[var(--color-warm-gray-100)] p-6 space-y-2">
              <p className="text-4xl font-normal [font-family:Georgia,serif] text-[var(--color-warm-gray-900)]">171 min</p>
              <p className="text-[var(--color-warm-gray-600)]">
                Average hold per session with the Kangarobe (range 20 to 308 minutes). The same NICU&rsquo;s median kangaroo care session in 2022 was 75 minutes, based on quality improvement data.
              </p>
            </div>
            <div className="border border-[var(--color-warm-gray-100)] p-6 space-y-2">
              <p className="text-4xl font-normal [font-family:Georgia,serif] text-[var(--color-warm-gray-900)]">~4 min</p>
              <p className="text-[var(--color-warm-gray-600)]">
                Average time to move the baby to the parent (4.2 minutes) and back to bed (4 minutes).
              </p>
            </div>
          </div>
          <p className="text-sm text-[var(--color-warm-gray-600)]">
            The 75-minute figure comes from the unit&rsquo;s earlier records, not from a control group in this study.
          </p>

          <div className="space-y-8">
            <h3>Survey responses</h3>
            <p className="text-[var(--color-warm-gray-600)]">
              The share of people who agreed or strongly agreed, compared with the methods they had used before. Teal is agree, red is disagree, and gray is neutral or no answer.
            </p>
            <div className="grid md:grid-cols-2 gap-10">
              {surveys.map((survey) => (
                <div key={survey.group} className="space-y-5">
                  <h4>{survey.group}</h4>
                  <ul className="space-y-5">
                    {survey.rows.map((row) => (
                      <li key={row.label} className="space-y-2">
                        <div className="flex justify-between gap-4 text-sm">
                          <span className="text-[var(--color-warm-gray-900)]">{row.label}</span>
                          <span className="text-[var(--color-warm-gray-600)] whitespace-nowrap tabular-nums">
                            {row.positive}% agree{row.negative > 0 ? ` · ${row.negative}% disagree` : ''}
                          </span>
                        </div>
                        <SurveyBar positive={row.positive} negative={row.negative} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="text-sm text-[var(--color-warm-gray-600)]">
              Many parents and nurses did not use the vertical access window. Of those who answered that question, no one disagreed that it made procedures easier.
            </p>
          </div>
        </div>
      </section>

      <section id="safety" className="py-16 md:py-20 bg-[var(--color-warm-gray-50)] scroll-mt-24">
        <div className="max-w-4xl mx-auto px-5 lg:px-[60px] space-y-8">
          <h2>Safety findings and limitations</h2>
          <ul className="space-y-4 text-[var(--color-warm-gray-600)] list-disc pl-5">
            <li>The authors reported no safety events with the Kangarobe during the study.</li>
            <li>For the last seven babies, temperature was taken before and after kangaroo care. On average it rose by 0.1&nbsp;&deg;C, not counting one baby whose temperature fell by 2.3&nbsp;&deg;C (from 38.6 to 36.3&nbsp;&deg;C).</li>
            <li>No intubated babies were enrolled. The garment is designed to hold ventilator tubing, but use with endotracheal and tracheostomy tubes still needs to be studied.</li>
            <li>The study was small (25 pairs) and did not compare each parent&rsquo;s holds with and without the Kangarobe.</li>
            <li>Parents with more experience transferring their baby may have lowered the transfer times.</li>
            <li>The study looked at feasibility, comfort and ease of use. It was not designed to show effects on health outcomes. The authors call for larger studies.</li>
          </ul>
        </div>
      </section>

      <section id="regulatory" className="py-16 md:py-20 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-5 lg:px-[60px] space-y-6">
          <h2>Regulatory status</h2>
          <p className="text-[var(--color-warm-gray-600)] max-w-3xl">
            The Kangarobe is a Class I medical device that is exempt from FDA premarket notification (510(k)). This means it did not need FDA clearance before it could be sold. It is not &ldquo;FDA approved&rdquo; or &ldquo;FDA cleared.&rdquo; Like all medical devices, it remains subject to the FDA&rsquo;s general controls.
          </p>
          <p className="text-sm text-[var(--color-warm-gray-600)]">
            Learn more:{' '}
            <a href="https://www.fda.gov/medical-devices/classify-your-medical-device/class-i-and-class-ii-device-exemptions" target="_blank" rel="noopener noreferrer" className="underline">FDA, Class I and II device exemptions</a>
            {' · '}
            <a href="https://www.fda.gov/medical-devices/regulatory-controls/general-controls-medical-devices" target="_blank" rel="noopener noreferrer" className="underline">FDA, General controls for medical devices</a>
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[var(--color-warm-gray-50)]">
        <div className="max-w-4xl mx-auto px-5 lg:px-[60px] space-y-6">
          <h2>Disclosures</h2>
          <h3 className="pt-2">The inventors</h3>
          <ul className="grid sm:grid-cols-2 gap-4">
            <li className="border-t border-[var(--color-warm-gray-100)] pt-4 [font-family:Georgia,serif] text-xl text-[#484747]">Ruth Ann Crystal, MD</li>
            <li className="border-t border-[var(--color-warm-gray-100)] pt-4 [font-family:Georgia,serif] text-xl text-[#484747]">Jules Sherman, MS, MFA</li>
          </ul>
          <p className="text-[var(--color-warm-gray-600)]">
            Ruth Ann Crystal, MD, and Jules Sherman, MS, MFA, two of the study&rsquo;s authors, are the inventors of the Kangarobe. The Kangarobe is made by Gold Health, LLC (Palo Alto, CA) and is covered by U.S. Patent No. 11,819,142.
          </p>
          <h3 className="pt-4">Citation</h3>
          <p className="text-[var(--color-warm-gray-600)]">
            McMillin A, Presser Aiden A, Sherman JP, Crystal RA, Rhine WD. Reimagining Kangaroo Care for Preterm Infants: A Novel Garment for Safe and Comfortable Bonding. <em>Children</em>. 2024;11(11):1392.{' '}
            <a href={STUDY_URL} target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary-deep-teal)] underline underline-offset-4 break-words">
              doi.org/10.3390/children11111392
            </a>
          </p>
          <p className="pt-4">
            <Link to="/contact" className="font-medium text-[var(--color-primary-deep-teal)] underline underline-offset-4 hover:no-underline">
              Contact us about bringing the Kangarobe to your unit
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
