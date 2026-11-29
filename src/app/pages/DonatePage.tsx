import { Link } from 'react-router';

// DONATION FORM
// When the Zeffy (or other) donation form is ready, paste its embed link
// between the quotes below. In Zeffy this is under the form's "Share" >
// "Embed" options; copy only the https://... address from inside src="...".
// While this is empty, the page shows a "coming soon" box instead of a form.
const DONATION_FORM_EMBED_URL = '';

// TAX STATUS
// Do not say gifts are tax-deductible until the IRS has recognized the
// organization (or a fiscal sponsor is receiving the gifts). Once that is
// true, replace this sentence with the exact status and EIN.
const TAX_STATUS_NOTE =
  'We will share our tax status here before we begin accepting donations. If you need a tax receipt, please contact us before you give.';

const IRS_SEARCH_URL = 'https://www.irs.gov/charities-non-profits/tax-exempt-organization-search';

const otherWays = [
  { title: 'Partner with us', text: 'Hospitals, researchers and companies can work with us on NICU products.', to: '/partner' },
  { title: 'Internships', text: 'Students can apply to help with our work.', to: '/internships' },
  { title: 'Get in touch', text: 'Ask about corporate gifts, sponsorship or anything else.', to: '/contact' },
];

export function DonatePage() {
  return (
    <div className="bg-white">
      <section className="bg-[var(--color-cream)] py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-5 lg:px-[60px] space-y-6">
          <p className="text-xs font-normal uppercase tracking-[0.1em] text-[var(--color-primary-deep-teal)]">
            Donate
          </p>
          <h1>Support NICU Baby Care</h1>
          <p className="text-lg text-[var(--color-warm-gray-600)]">
            NICU Baby Care supports practical innovations for babies in the NICU and their families, starting with the Kangarobe&trade;. Your gift helps that work continue.
          </p>
        </div>
      </section>

      <section id="give" className="py-16 md:py-20 scroll-mt-24">
        <div className="max-w-3xl mx-auto px-5 lg:px-[60px] space-y-6">
          <h2>Make a gift</h2>
          {DONATION_FORM_EMBED_URL ? (
            <iframe
              title="Donation form"
              src={DONATION_FORM_EMBED_URL}
              className="w-full min-h-[900px] border-0"
              allow="payment"
              loading="lazy"
            />
          ) : (
            <div className="border border-dashed border-[var(--color-primary-deep-teal)] bg-[var(--color-warm-gray-50)] p-10 text-center space-y-4">
              <p className="[font-family:Georgia,serif] text-2xl text-[var(--color-warm-gray-900)]">
                Online giving is coming soon via{' '}
                <a href="https://www.zeffy.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-1 text-[var(--color-primary-deep-teal)] hover:no-underline">zeffy.com</a>
              </p>
              <p className="text-[var(--color-warm-gray-600)] max-w-xl mx-auto">
                We are setting up a secure donation form. Until it is ready, please contact us if you would like to give.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded font-medium bg-[var(--color-primary-deep-teal)] text-white hover:bg-[var(--color-primary-deep-teal-hover)] transition-colors"
              >
                Contact us
              </Link>
            </div>
          )}

          <div className="border-t border-[var(--color-warm-gray-100)] pt-6 space-y-2">
            <h3 className="text-xl">About tax deductions</h3>
            <p className="text-sm text-[var(--color-warm-gray-600)]">{TAX_STATUS_NOTE}</p>
            <p className="text-sm text-[var(--color-warm-gray-600)]">
              In the U.S., gifts are tax-deductible only when they go to an organization the IRS recognizes as qualified. You can look up any organization with the{' '}
              <a href={IRS_SEARCH_URL} target="_blank" rel="noopener noreferrer" className="underline">IRS Tax Exempt Organization Search</a>.
            </p>
            <p className="text-xs text-[var(--color-warm-gray-600)]">
              Source:{' '}
              <a href="https://www.irs.gov/charities-non-profits/charitable-organizations/charitable-contribution-deductions" target="_blank" rel="noopener noreferrer" className="underline">IRS, Charitable contribution deductions</a>
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[var(--color-warm-gray-50)]">
        <div className="max-w-5xl mx-auto px-5 lg:px-[60px] space-y-10">
          <h2 className="max-w-3xl">Other ways to help</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {otherWays.map((way) => (
              <Link
                key={way.title}
                to={way.to}
                className="block bg-white border border-[var(--color-warm-gray-100)] p-8 hover:border-[var(--color-primary-deep-teal)] transition-colors"
              >
                <h3 className="text-xl mb-2">{way.title}</h3>
                <p className="text-[var(--color-warm-gray-600)]">{way.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
