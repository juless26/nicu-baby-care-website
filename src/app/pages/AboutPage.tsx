import { Target, Eye } from 'lucide-react';
const rhinePhoto = 'https://cpqcc.org/files/styles/large_profile/public/W.%20Rhine.png';

// Board members, as Jules provided them (2026-11-29). Titles come only from
// the linked public profiles. Do not add anyone who has not been confirmed.
// Photos: add only with permission, imported from src/imports.
type BoardMember = { name: string; initials: string; role: string; bio?: string; link?: { href: string; label: string }; photo?: string };
const board: BoardMember[] = [
  {
    name: 'Henry Lee, MD',
    initials: 'HL',
    role: 'Board member',
    bio: 'Neonatologist. Clinical Director of UCSD Neonatology and Medical Director of the UCSD Jacobs Medical Center NICU.',
    link: { href: 'https://www.rchsd.org/doctors/henry-lee-md/', label: "Rady Children's profile" },
  },
  {
    name: 'Victor Chiang',
    initials: 'VC',
    role: 'Board member',
    bio: 'Founder, Tiberius Family Office, Inc.',
    link: { href: 'https://www.linkedin.com/in/vchiang/', label: 'LinkedIn' },
  },
];

export function AboutPage() {
  return (
    <div className="pt-24 pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[var(--color-primary-deep-teal)] to-[var(--color-primary-deep-teal)] text-white py-20">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-[60px]">
          <div className="max-w-3xl">
            <h1 className="mb-6 text-white">About NICU Baby Care</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              We are a nonprofit organization dedicated to launching innovative products that transform care for premature and critically ill newborns in neonatal intensive care units worldwide.
            </p>
            {/* Form 1023 has been filed with the IRS (confirmed by Jules, 2026-12-03).
                Change to "501(c)(3)" only after the IRS sends its determination letter. */}
            <p className="mt-4 text-sm text-white/80">501(c)(3) status pending</p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-[60px]">
          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-[var(--color-primary-deep-teal)]/10 flex items-center justify-center">
                  <Target className="w-6 h-6 text-[var(--color-primary-deep-teal)]" />
                </div>
                <h2>Our Mission</h2>
              </div>
              <p className="text-[var(--color-warm-gray-600)] leading-relaxed text-lg">
                To identify, support, and launch innovative medical products and technologies that improve outcomes for babies in neonatal intensive care, while making these innovations accessible to hospitals and families worldwide.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-[var(--color-primary-deep-teal)]/10 flex items-center justify-center">
                  <Eye className="w-6 h-6 text-[var(--color-primary-deep-teal)]" />
                </div>
                <h2>Our Vision</h2>
              </div>
              <p className="text-[var(--color-warm-gray-600)] leading-relaxed text-lg">
                A world where every premature and critically ill baby has access to the most advanced, compassionate care possible, regardless of geographic location or economic circumstances.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-[var(--color-warm-gray-50)]">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-[60px]">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-6">Our Story</h2>
              <div className="space-y-4 text-[var(--color-warm-gray-600)] leading-relaxed">
                <p>
                  NICU Baby Care was started by{' '}
                  <a href="https://cpqcc.org/people/william-rhine" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary-deep-teal)] underline underline-offset-4">Dr. William Rhine</a>, Professor of Pediatrics at Stanford Medicine and medical director of the Neonatal Intensive Care Unit at Lucile Packard Children&rsquo;s Hospital for 15 years. He is also an author of the Kangarobe clinical study.
                </p>
                <p>
                  He founded it with a clear purpose: to bridge the gap between innovative medical technology and the families who need it most.
                </p>
                <p>
                  The Kangarobe&trade; is the first product NICU Baby Care supports, not the only one. Our mission is broader than any single product, and we plan to support more practical innovations for NICU babies, families and care teams over time.
                </p>
                <p>
                  Every year, about 13.4 million babies are born preterm worldwide (<a href="https://www.who.int/en/news-room/fact-sheets/detail/preterm-birth" target="_blank" rel="noopener noreferrer" className="underline">WHO</a>). These tiny fighters face significant health challenges, and the quality of care they receive in their first days, weeks, and months can make all the difference.
                </p>
                <p>
                  We believe that innovation has the power to save lives. By supporting the development and deployment of cutting-edge NICU products—from advanced monitoring systems to comfort-enhancing devices—we're working to give every baby the best possible start.
                </p>
              </div>
            </div>
            <figure className="w-full max-w-sm mx-auto md:mx-0 md:justify-self-center">
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={rhinePhoto}
                  alt="Dr. William Rhine"
                  width={540}
                  height={630}
                  className="w-full h-auto object-cover"
                />
              </div>
              <figcaption className="mt-3 text-sm text-[var(--color-warm-gray-600)]">
                Dr. William Rhine, founder. Photo:{' '}
                <a href="https://cpqcc.org/people/william-rhine" target="_blank" rel="noopener noreferrer" className="underline">CPQCC</a>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {board.length > 0 && (
      <section id="board" className="py-20 bg-white scroll-mt-24" aria-labelledby="board-heading">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-[60px]">
          <h2 id="board-heading" className="mb-12">Our Board</h2>
          <ul className="grid md:grid-cols-2 gap-10 max-w-5xl">
            {board.map((m, i) => (
              <li key={m.name + i} className="flex gap-5 border-t border-[var(--color-warm-gray-100)] pt-6">
                {m.photo ? (
                  <img src={m.photo} alt="" className="w-20 h-20 rounded-full object-cover shrink-0" />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-[var(--color-primary-deep-teal)] text-white flex items-center justify-center text-xl shrink-0 [font-family:Georgia,serif]" aria-hidden="true">
                    {m.initials}
                  </div>
                )}
                <div>
                  <h3 className="text-xl">{m.name}</h3>
                  <p className="text-[var(--color-primary-deep-teal)] text-sm uppercase tracking-[0.08em] mt-1">{m.role}</p>
                  {m.bio && <p className="text-[var(--color-warm-gray-600)] mt-3">{m.bio}</p>}
                  {m.link && (
                    <a href={m.link.href} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-sm text-[var(--color-primary-deep-teal)] underline underline-offset-4">
                      {m.link.label}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      )}
    </div>
  );
}
