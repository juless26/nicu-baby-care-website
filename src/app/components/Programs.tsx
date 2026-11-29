import { Link } from 'react-router';
import { ArrowRight, Stethoscope, Lightbulb, Users, Heart } from 'lucide-react';

const programs: { icon: typeof Stethoscope; title: string; description: string; to?: string; linkLabel?: string }[] = [
  {
    icon: Stethoscope,
    title: 'NICU product innovation support',
    description: 'We support medical device and product design innovation for premature and critically ill newborns.',
  },
  {
    icon: Lightbulb,
    title: 'Research Partnerships',
    description: 'Funding breakthrough research in neonatal care, collaborating with leading medical institutions to advance scientific understanding.',
  },
  {
    icon: Users,
    title: 'Family Resources',
    description: 'Cited information for NICU families on kangaroo care, what other parents experienced, and questions to ask the care team.',
    to: '/for-parents',
    linkLabel: 'Visit For Parents',
  },
  {
    icon: Heart,
    title: 'Product Accessibility',
    description: 'Ensuring life-saving innovations reach hospitals and NICUs around the world, especially in underserved communities.',
  }
];

export function Programs() {
  return (
    <section className="py-20 md:py-24 bg-[var(--color-warm-gray-50)]">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-[60px]">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-normal uppercase tracking-[0.1em] text-[var(--color-primary-deep-teal)] mb-4">
            What We Do
          </div>
          <h2 className="mb-6">
            Activities
          </h2>
          <p className="text-lg text-[var(--color-warm-gray-600)]">
            We focus on four key areas to create lasting impact in neonatal care
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 border border-[var(--color-warm-gray-100)]"
              >
                <Icon className="w-6 h-6 mb-6 text-[var(--color-primary-deep-teal)]" aria-hidden="true" />
                <h3 className="mb-4">
                  {program.title}
                </h3>
                <p className="text-[var(--color-warm-gray-600)] leading-relaxed">
                  {program.description}
                </p>
                {program.to && (
                  <Link to={program.to} className="mt-4 inline-flex items-center gap-2 text-[var(--color-primary-deep-teal)] hover:underline underline-offset-4">
                    {program.linkLabel} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
