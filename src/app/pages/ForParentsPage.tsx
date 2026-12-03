import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router';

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


// Sources for the "Safe holding during opioid treatment" tab.
const oudSources = {
  aapNows: { name: 'American Academy of Pediatrics: Caring for Babies with NOWS', url: 'https://www.healthychildren.org/English/ages-stages/prenatal/Pages/Neonatal-Opioid-Withdrawal-Syndrome.aspx' },
  aapSleep: { name: 'American Academy of Pediatrics: A Parent\u2019s Guide to Safe Sleep', url: 'https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/A-Parents-Guide-to-Safe-Sleep.aspx' },
  cdc: { name: 'CDC: Treatment of Opioid Use Disorder Before, During, and After Pregnancy', url: 'https://www.cdc.gov/opioid-use-during-pregnancy/treatment/index.html' },
};

type Src = { name: string; url: string };

function SourceLine({ src }: { src: Src[] }) {
  return (
    <p className="text-xs text-[var(--color-warm-gray-600)]">
      Source:{' '}
      {src.map((s, j) => (
        <span key={s.url}>
          {j > 0 && ' \u00b7 '}
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">{s.name}</a>
        </span>
      ))}
    </p>
  );
}

const oudSections: { heading: string; points: string[]; src: Src[] }[] = [
  {
    heading: 'What neonatal opioid withdrawal syndrome (NOWS) is',
    points: [
      'Babies exposed to opioids before birth, including prescribed treatment medicines, may show signs of withdrawal within a few hours or days of birth.',
      'Signs can include a lot of crying and fussiness, trembling, broken sleep, loose stools, vomiting, sweating or fever, and frequent yawning and sneezing.',
      'With supportive care and close follow-up, babies with NOWS can recover.',
    ],
    src: [oudSources.aapNows, oudSources.cdc],
  },
  {
    heading: 'Your closeness is part of the care',
    points: [
      'When possible, parents may be encouraged to room in with their baby. Cuddling and staying close gives you an active role in comforting your baby and supports bonding.',
      'Many babies with NOWS settle better with skin-to-skin cuddling in a darkened room with the lights set low, or when snugly swaddled in a soft, light blanket.',
      'Keeping visitors to a minimum helps keep things quiet and calm, which can also ease symptoms.',
    ],
    src: [oudSources.aapNows],
  },
  {
    heading: 'Feeding your baby',
    points: [
      'Breastfeeding is generally safe as long as the breastfeeding parent is receiving treatment for opioid use disorder (OUD) and has had no significant recent lapses. Talk with your care team about what is right for you.',
    ],
    src: [oudSources.aapNows],
  },
  {
    heading: 'Holding your baby safely when you are tired',
    points: [
      'Avoid falling asleep while holding your baby on a couch, soft armchair or cushion. The risk of sleep-related infant death is up to 67 times higher in these places.',
      'Do not share a bed with your baby if you have taken medicines or other substances that can make it harder to wake up. The risk is more than 10 times higher.',
      'If you feel sleepy, put your baby down on their back in their own safe sleep space.',
    ],
    src: [oudSources.aapSleep],
  },
  {
    heading: 'Keep taking your treatment',
    points: [
      'The CDC, ACOG and SAMHSA recommend that mothers with OUD keep taking their medication (such as methadone or buprenorphine) as prescribed after the baby is born. Any change should be planned with your healthcare team.',
      'Withdrawal signs in a newborn are an expected possibility with these medicines, and they are not a reason to stop treatment.',
    ],
    src: [oudSources.cdc],
  },
];

function SafeHoldingPanel() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-3xl mx-auto px-5 lg:px-[60px] space-y-10">
        <div className="space-y-4">
          <h2>Safe holding during opioid treatment</h2>
          <p className="text-[var(--color-warm-gray-600)]">
            For mothers in treatment for opioid use disorder and their babies with neonatal opioid withdrawal syndrome. Every family deserves care without stigma, and you are an important part of your baby&rsquo;s recovery.
          </p>
        </div>
        {oudSections.map((sec) => (
          <div key={sec.heading} className="space-y-3">
            <h3>{sec.heading}</h3>
            <ul className="list-disc pl-5 space-y-2 text-[var(--color-warm-gray-600)]">
              {sec.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
            <SourceLine src={sec.src} />
          </div>
        ))}
        <div className="bg-[var(--color-warm-gray-50)] border border-[var(--color-warm-gray-100)] p-6 space-y-2">
          <h3 className="text-xl">Need support?</h3>
          <p className="text-[var(--color-warm-gray-600)]">
            SAMHSA&rsquo;s National Helpline is free and confidential: <a href="tel:18006624357" className="underline text-[var(--color-primary-deep-teal)]">1-800-662-HELP (4357)</a>.
          </p>
          <SourceLine src={[oudSources.cdc]} />
        </div>
        <p className="text-sm text-[var(--color-warm-gray-600)] border-t border-[var(--color-warm-gray-100)] pt-6">
          This page is general information, not medical advice. Always follow the guidance of your baby&rsquo;s care team and your own healthcare provider.
        </p>
      </div>
    </section>
  );
}

// Filing-cabinet tabs. To add a resource, add an entry here.
// `anchors` are in-page links (like #questions) that should open that tab.
const resourceTabs: { id: string; label: string; anchors: string[]; panel: () => ReactNode }[] = [
  { id: 'kangaroo-care-tab', label: 'Kangaroo care', anchors: ['kangaroo-care', 'parent-voices', 'questions'], panel: () => <KangarooCarePanel /> },
  { id: 'safe-holding', label: 'Safe holding during opioid treatment', anchors: ['safe-holding'], panel: () => <SafeHoldingPanel /> },
];

function KangarooCarePanel() {
  return (
    <>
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
            <Link to="/products/kangarobe#results" className="underline">See the full results</Link>.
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
    </>
  );
}

export function ForParentsPage() {
  const { hash } = useLocation();
  const findTab = (h: string) => {
    const id = h.replace('#', '');
    const i = resourceTabs.findIndex((t) => t.id === id || t.anchors.includes(id));
    return i < 0 ? 0 : i;
  };
  const [active, setActive] = useState(() => findTab(hash));
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!hash) return;
    setActive(findTab(hash));
    requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
  }, [hash]);

  const select = (i: number) => {
    setActive(i);
    tabRefs.current[i]?.focus();
  };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = resourceTabs.length;
    if (e.key === 'ArrowRight') { e.preventDefault(); select((active + 1) % n); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); select((active - 1 + n) % n); }
    else if (e.key === 'Home') { e.preventDefault(); select(0); }
    else if (e.key === 'End') { e.preventDefault(); select(n - 1); }
  };

  return (
    <div className="bg-white">
      <section className="bg-[var(--color-cream)] pt-16 md:pt-24">
        <div className="max-w-5xl mx-auto px-5 lg:px-[60px] space-y-6">
          <p className="text-xs font-normal uppercase tracking-[0.1em] text-[var(--color-primary-deep-teal)]">
            Family resources
          </p>
          <h1>Resources for NICU families</h1>
          <p className="text-lg text-[var(--color-warm-gray-600)] max-w-3xl">
            Practical, cited information for holding and comforting your baby. Choose a topic below.
          </p>
          <div role="tablist" aria-label="Family resource topics" className="flex items-stretch gap-1.5 overflow-x-auto pt-6">
            {resourceTabs.map((t, i) => {
              const selected = i === active;
              return (
                <button
                  key={t.id}
                  ref={(el) => { tabRefs.current[i] = el; }}
                  id={`tab-${t.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`panel-${t.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={onKey}
                  className={`flex-1 md:flex-none text-left md:whitespace-nowrap px-4 md:px-5 py-3 text-sm md:text-base leading-snug rounded-t-lg border border-b-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-primary-deep-teal)] ${
                    selected
                      ? 'bg-[var(--color-primary-deep-teal)] border-[var(--color-primary-deep-teal)] text-white font-medium'
                      : 'bg-[#E8E5DF] border-[#8F897F] text-[#3F3B37] hover:bg-[#DCD8D0] hover:text-[var(--color-primary-deep-teal)]'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {resourceTabs.map((t, i) => (
        <div
          key={t.id}
          id={`panel-${t.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${t.id}`}
          hidden={i !== active}
          tabIndex={0}
          className="border-t-4 border-[var(--color-primary-deep-teal)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-primary-deep-teal)]"
        >
          {i === active && t.panel()}
        </div>
      ))}
    </div>
  );
}
