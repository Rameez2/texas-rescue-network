import Link from "next/link"

export default function FundsPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b bg-stone-50/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link href="/" className="font-serif text-2xl font-bold text-amber-900">
            Texas Rescue Network
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link href="/" className="text-stone-700 hover:text-amber-900">
              Home
            </Link>
            <Link href="/about" className="text-stone-700 hover:text-amber-900">
              About Us
            </Link>
            <Link href="/success-stories" className="text-stone-700 hover:text-amber-900">
              Success Stories
            </Link>
            <Link href="/animals" className="text-stone-700 hover:text-amber-900">
              Animals in Need
            </Link>
            <Link href="/funds" className="text-amber-900 font-semibold">
              Where Funds Go
            </Link>
            <Link href="/blog" className="text-stone-700 hover:text-amber-900">
              Blog
            </Link>
            <Link href="/donate" className="rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900">
              Donate
            </Link>
          </div>

          <button className="md:hidden">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-amber-50 to-stone-100 py-20">
          <div className="mx-auto max-w-7xl px-4">
            <h1 className="font-serif text-5xl font-bold text-stone-900 text-center">Where Your Funds Go</h1>
            <p className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-stone-700 text-center">
              Transparency matters. We want you to know exactly how your donation makes a difference in the lives of
              rescued animals.
            </p>
          </div>
        </section>

        {/* Budget Breakdown */}
        <section className="py-20">
          <div className="mx-auto max-w-5xl px-4">
            <h2 className="font-serif text-4xl font-bold text-stone-900 text-center">2024 Budget Breakdown</h2>
            <p className="mt-4 text-lg text-stone-600 text-center">
              Every dollar you donate goes directly to helping animals in need
            </p>

            <div className="mt-12 space-y-6">
              {/* Medical Care */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-semibold text-stone-900">Medical Care & Treatment</span>
                  <span className="text-xl font-bold text-amber-900">45%</span>
                </div>
                <div className="h-8 w-full rounded-lg bg-stone-200">
                  <div className="h-8 rounded-lg bg-amber-800" style={{ width: "45%" }}></div>
                </div>
                <p className="mt-2 text-stone-600">
                  Veterinary services, surgeries, medications, vaccinations, and emergency care
                </p>
              </div>

              {/* Food & Shelter */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-semibold text-stone-900">Food & Shelter</span>
                  <span className="text-xl font-bold text-amber-900">30%</span>
                </div>
                <div className="h-8 w-full rounded-lg bg-stone-200">
                  <div className="h-8 rounded-lg bg-amber-700" style={{ width: "30%" }}></div>
                </div>
                <p className="mt-2 text-stone-600">
                  Nutritious food, foster care supplies, bedding, and temporary housing facilities
                </p>
              </div>

              {/* Foster & Adoption */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-semibold text-stone-900">Foster & Adoption Programs</span>
                  <span className="text-xl font-bold text-amber-900">15%</span>
                </div>
                <div className="h-8 w-full rounded-lg bg-stone-200">
                  <div className="h-8 rounded-lg bg-amber-600" style={{ width: "15%" }}></div>
                </div>
                <p className="mt-2 text-stone-600">
                  Foster family support, adoption events, home visits, and matching services
                </p>
              </div>

              {/* Operations */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-semibold text-stone-900">Operations & Outreach</span>
                  <span className="text-xl font-bold text-amber-900">10%</span>
                </div>
                <div className="h-8 w-full rounded-lg bg-stone-200">
                  <div className="h-8 rounded-lg bg-amber-500" style={{ width: "10%" }}></div>
                </div>
                <p className="mt-2 text-stone-600">
                  Education programs, community outreach, website maintenance, and minimal administrative costs
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Impact Numbers */}
        <section className="bg-amber-800 py-16 text-stone-50">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="font-serif text-4xl font-bold text-center mb-12">2024 Impact by the Numbers</h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div className="text-center">
                <div className="text-5xl font-bold">487</div>
                <p className="mt-2 text-lg">Animals Rescued</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold">352</div>
                <p className="mt-2 text-lg">Successful Adoptions</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold">1,240</div>
                <p className="mt-2 text-lg">Vet Appointments</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold">89</div>
                <p className="mt-2 text-lg">Emergency Surgeries</p>
              </div>
            </div>
          </div>
        </section>

        {/* What Your Donation Does */}
        <section className="py-20 bg-stone-100">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="font-serif text-4xl font-bold text-stone-900 text-center">What Your Donation Provides</h2>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {/* $25 */}
              <div className="bg-stone-50 rounded-lg p-8 shadow-md">
                <div className="text-3xl font-bold text-amber-900 mb-4">$25</div>
                <h3 className="text-2xl font-bold text-stone-900 mb-3">Basic Vaccinations</h3>
                <ul className="space-y-2 text-stone-700">
                  <li className="flex items-start">
                    <span className="text-amber-800 mr-2">•</span>
                    Distemper and parvovirus vaccines for one dog
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-800 mr-2">•</span>
                    FVRCP vaccines for five cats
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-800 mr-2">•</span>
                    Rabies vaccination
                  </li>
                </ul>
              </div>

              {/* $50 */}
              <div className="bg-stone-50 rounded-lg p-8 shadow-md">
                <div className="text-3xl font-bold text-amber-900 mb-4">$50</div>
                <h3 className="text-2xl font-bold text-stone-900 mb-3">Spay/Neuter Support</h3>
                <ul className="space-y-2 text-stone-700">
                  <li className="flex items-start">
                    <span className="text-amber-800 mr-2">•</span>
                    Partial cost of spay/neuter surgery
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-800 mr-2">•</span>
                    Post-surgery medications
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-800 mr-2">•</span>
                    Recovery supplies
                  </li>
                </ul>
              </div>

              {/* $100 */}
              <div className="bg-stone-50 rounded-lg p-8 shadow-md">
                <div className="text-3xl font-bold text-amber-900 mb-4">$100</div>
                <h3 className="text-2xl font-bold text-stone-900 mb-3">Heartworm Treatment</h3>
                <ul className="space-y-2 text-stone-700">
                  <li className="flex items-start">
                    <span className="text-amber-800 mr-2">•</span>
                    Complete heartworm treatment for one dog
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-800 mr-2">•</span>
                    Required medications and monitoring
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-800 mr-2">•</span>
                    Follow-up veterinary care
                  </li>
                </ul>
              </div>

              {/* $250 */}
              <div className="bg-stone-50 rounded-lg p-8 shadow-md">
                <div className="text-3xl font-bold text-amber-900 mb-4">$250</div>
                <h3 className="text-2xl font-bold text-stone-900 mb-3">Monthly Foster Care</h3>
                <ul className="space-y-2 text-stone-700">
                  <li className="flex items-start">
                    <span className="text-amber-800 mr-2">•</span>
                    One month of food for multiple foster animals
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-800 mr-2">•</span>
                    Bedding, toys, and supplies
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-800 mr-2">•</span>
                    Routine veterinary check-ups
                  </li>
                </ul>
              </div>

              {/* $500 */}
              <div className="bg-stone-50 rounded-lg p-8 shadow-md">
                <div className="text-3xl font-bold text-amber-900 mb-4">$500</div>
                <h3 className="text-2xl font-bold text-stone-900 mb-3">Emergency Surgery</h3>
                <ul className="space-y-2 text-stone-700">
                  <li className="flex items-start">
                    <span className="text-amber-800 mr-2">•</span>
                    Life-saving emergency surgery
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-800 mr-2">•</span>
                    Overnight hospital care
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-800 mr-2">•</span>
                    Pain management and recovery
                  </li>
                </ul>
              </div>

              {/* $1000 */}
              <div className="bg-stone-50 rounded-lg p-8 shadow-md">
                <div className="text-3xl font-bold text-amber-900 mb-4">$1000</div>
                <h3 className="text-2xl font-bold text-stone-900 mb-3">Complete Special Needs Care</h3>
                <ul className="space-y-2 text-stone-700">
                  <li className="flex items-start">
                    <span className="text-amber-800 mr-2">•</span>
                    Full medical treatment for complex cases
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-800 mr-2">•</span>
                    Extended foster care and rehabilitation
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-800 mr-2">•</span>
                    Ongoing medications and therapy
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Financial Accountability */}
        <section className="py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="font-serif text-4xl font-bold text-stone-900 text-center">Our Commitment to Transparency</h2>

            <div className="mt-12 space-y-8">
              <div className="border-l-4 border-amber-800 pl-6">
                <h3 className="text-2xl font-bold text-stone-900">Financial Accountability</h3>
                <p className="mt-3 text-lg text-stone-700 leading-relaxed">
                  We maintain detailed financial records and undergo annual independent audits. Our financial statements
                  are available to all donors and supporters upon request.
                </p>
              </div>

              <div className="border-l-4 border-amber-800 pl-6">
                <h3 className="text-2xl font-bold text-stone-900">501(c)(3) Nonprofit Status</h3>
                <p className="mt-3 text-lg text-stone-700 leading-relaxed">
                  Texas Rescue Network is a registered 501(c)(3) nonprofit organization. All donations are
                  tax-deductible to the fullest extent allowed by law. Tax ID: 12-3456789
                </p>
              </div>

              <div className="border-l-4 border-amber-800 pl-6">
                <h3 className="text-2xl font-bold text-stone-900">No-Kill Philosophy</h3>
                <p className="mt-3 text-lg text-stone-700 leading-relaxed">
                  We are proud to be a no-kill organization. Every animal in our care receives the time, medical
                  attention, and love they need to find their forever home, regardless of how long it takes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-amber-800 py-16 text-stone-50">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="font-serif text-4xl font-bold">Make a Direct Impact Today</h2>
            <p className="mt-4 text-xl leading-relaxed">
              Your donation goes directly to saving lives. Every contribution matters.
            </p>
            <div className="mt-8">
              <Link
                href="/donate"
                className="inline-block rounded-md bg-stone-50 px-10 py-4 text-lg font-medium text-amber-900 hover:bg-stone-100"
              >
                Donate Now
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-stone-800 py-12 text-stone-300">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <h3 className="font-serif text-xl font-bold text-stone-50">Texas Rescue Network</h3>
              <p className="mt-4 text-sm leading-relaxed">
                Dedicated to rescuing, rehabilitating, and rehoming cats and dogs across Texas since 2010.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-stone-50">Quick Links</h4>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <Link href="/about" className="hover:text-amber-400">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/animals" className="hover:text-amber-400">
                    Adopt
                  </Link>
                </li>
                <li>
                  <Link href="/foster" className="hover:text-amber-400">
                    Foster
                  </Link>
                </li>
                <li>
                  <Link href="/volunteer" className="hover:text-amber-400">
                    Volunteer
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-stone-50">Resources</h4>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <Link href="/success-stories" className="hover:text-amber-400">
                    Success Stories
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-amber-400">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-amber-400">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-amber-400">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-stone-50">Contact</h4>
              <ul className="mt-4 space-y-2 text-sm">
                <li>Austin, Texas</li>
                <li>info@texasrescue.org</li>
                <li>(512) 555-PETS</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-stone-700 pt-8 text-center text-sm">
            <p>&copy; 2025 Texas Rescue Network. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
