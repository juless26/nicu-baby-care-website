// Hosted in the NICU Baby Care Dropbox. Replace with a file in src/imports once uploaded.
const missionPhoto = 'https://www.dropbox.com/scl/fi/km1njpmdpytm6y3zrbgdq/premature-baby-in-nicu-545701274-5946e5b85f9b58d58a54e7a2.jpg?rlkey=u2z8gal8rk8my2heoo8p7lctx&raw=1';

export function Mission() {
  return (
    <section className="pt-0 pb-20 md:pb-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-[60px]">
        <div className="grid md:grid-cols-5 gap-12 md:items-stretch">
          <div className="md:col-span-2">
            <div className="aspect-[4/3] md:aspect-auto md:h-full md:min-h-[420px] overflow-hidden">
              <img
                src={missionPhoto}
                alt="A parent holding a premature baby with a feeding tube skin to skin"
                className="w-full h-full object-cover object-[30%_60%]"
              />
            </div>
          </div>

          <div className="md:col-span-3 space-y-6">
            <div className="text-xs font-normal uppercase tracking-[0.1em] text-[var(--color-primary-deep-teal)]">
              Our Mission
            </div>

            <h2>
              Every Baby Deserves the Best Start
            </h2>

            <div className="space-y-4 text-[var(--color-warm-gray-600)] leading-relaxed">
              <p>
                NICU Baby Care was founded on a simple yet powerful belief: innovation can save lives. Each year, millions of babies are born prematurely or with critical health conditions that require specialized care.
              </p>

              <p>
                We partner with medical researchers, engineers, and healthcare providers to develop and launch life-changing products that address the most pressing needs in neonatal intensive care units worldwide.
              </p>

              <p>
                The Kangarobe&trade; is the first product we support. It won&rsquo;t be the last: we plan to support more innovations for NICU babies and their families over time.
              </p>

              <p>
                From advanced monitoring systems to comfort-enhancing technologies, every product we support is designed with one goal in mind: giving NICU babies and their families hope for a healthier tomorrow.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
