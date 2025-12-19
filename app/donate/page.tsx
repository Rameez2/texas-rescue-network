import Link from "next/link"

export default function DonatePage() {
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
            <Link href="/funds" className="text-stone-700 hover:text-amber-900">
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
          <div className="mx-auto max-w-7xl px-4 text-center">
            <h1 className="font-serif text-5xl font-bold text-stone-900">Your Donation Saves Lives</h1>
            <p className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-stone-700">
              Every contribution directly impacts animals in crisis, providing immediate veterinary care, life-saving
              medications, and safe haven for those who have nowhere else to turn.
            </p>
          </div>
        </section>

        {/* Donation Amounts */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="font-serif text-4xl font-bold text-stone-900 text-center">Choose Your Impact</h2>
            <p className="mt-4 text-lg text-stone-600 text-center">Select a donation amount that works for you</p>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {/* $25 */}
              <div className="bg-stone-50 rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow border-2 border-transparent hover:border-amber-800">
                <div className="text-center">
                  <div className="text-4xl font-bold text-amber-900">$25</div>
                  <p className="mt-3 text-lg text-stone-700 font-medium">Provides vaccines for 5 animals</p>
                  <button className="mt-6 w-full rounded-md bg-amber-800 px-6 py-3 text-stone-50 hover:bg-amber-900">
                    Donate $25
                  </button>
                </div>
              </div>

              {/* $50 */}
              <div className="bg-stone-50 rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow border-2 border-transparent hover:border-amber-800">
                <div className="text-center">
                  <div className="text-4xl font-bold text-amber-900">$50</div>
                  <p className="mt-3 text-lg text-stone-700 font-medium">Covers spay/neuter for one animal</p>
                  <button className="mt-6 w-full rounded-md bg-amber-800 px-6 py-3 text-stone-50 hover:bg-amber-900">
                    Donate $50
                  </button>
                </div>
              </div>

              {/* $100 */}
              <div className="bg-stone-50 rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow border-2 border-transparent hover:border-amber-800">
                <div className="text-center">
                  <div className="text-4xl font-bold text-amber-900">$100</div>
                  <p className="mt-3 text-lg text-stone-700 font-medium">Covers heartworm treatment for one dog</p>
                  <button className="mt-6 w-full rounded-md bg-amber-800 px-6 py-3 text-stone-50 hover:bg-amber-900">
                    Donate $100
                  </button>
                </div>
              </div>

              {/* $250 */}
              <div className="bg-stone-50 rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow border-2 border-transparent hover:border-amber-800">
                <div className="text-center">
                  <div className="text-4xl font-bold text-amber-900">$250</div>
                  <p className="mt-3 text-lg text-stone-700 font-medium">Provides monthly foster care supplies</p>
                  <button className="mt-6 w-full rounded-md bg-amber-800 px-6 py-3 text-stone-50 hover:bg-amber-900">
                    Donate $250
                  </button>
                </div>
              </div>

              {/* $500 */}
              <div className="bg-stone-50 rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow border-2 border-transparent hover:border-amber-800">
                <div className="text-center">
                  <div className="text-4xl font-bold text-amber-900">$500</div>
                  <p className="mt-3 text-lg text-stone-700 font-medium">Funds emergency surgery for one animal</p>
                  <button className="mt-6 w-full rounded-md bg-amber-800 px-6 py-3 text-stone-50 hover:bg-amber-900">
                    Donate $500
                  </button>
                </div>
              </div>

              {/* $1000 */}
              <div className="bg-stone-50 rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow border-2 border-transparent hover:border-amber-800">
                <div className="text-center">
                  <div className="text-4xl font-bold text-amber-900">$1000</div>
                  <p className="mt-3 text-lg text-stone-700 font-medium">
                    Sponsors complete care for a special needs animal
                  </p>
                  <button className="mt-6 w-full rounded-md bg-amber-800 px-6 py-3 text-stone-50 hover:bg-amber-900">
                    Donate $1000
                  </button>
                </div>
              </div>
            </div>

            {/* Custom Amount */}
            <div className="mt-12 max-w-2xl mx-auto">
              <div className="bg-stone-100 rounded-lg p-8 text-center">
                <h3 className="text-2xl font-bold text-stone-900">Choose Your Own Amount</h3>
                <p className="mt-2 text-stone-700">Every dollar makes a difference</p>
                <div className="mt-6 flex gap-4 max-w-md mx-auto">
                  <input
                    type="number"
                    placeholder="Enter amount"
                    className="flex-1 rounded-md px-4 py-3 border border-stone-300 text-stone-900"
                  />
                  <button className="rounded-md bg-amber-800 px-8 py-3 text-stone-50 hover:bg-amber-900">Donate</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Monthly Giving */}
        <section className="bg-amber-800 py-20 text-stone-50">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="font-serif text-4xl font-bold">Become a Monthly Donor</h2>
            <p className="mt-4 text-xl leading-relaxed">
              Monthly donations provide stable, predictable funding that allows us to plan ahead and save more lives.
            </p>
            <div className="mt-8 bg-stone-50 rounded-lg p-8 text-stone-900">
              <h3 className="text-2xl font-bold">Monthly Donor Benefits</h3>
              <ul className="mt-6 space-y-3 text-left max-w-2xl mx-auto text-lg">
                <li className="flex items-start">
                  <span className="text-amber-800 mr-3 text-2xl">✓</span>
                  <span>Priority updates on animals you have helped</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-800 mr-3 text-2xl">✓</span>
                  <span>Exclusive monthly newsletter with behind-the-scenes content</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-800 mr-3 text-2xl">✓</span>
                  <span>Invitations to special donor-only events</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-800 mr-3 text-2xl">✓</span>
                  <span>Recognition on our website (optional)</span>
                </li>
              </ul>
              <button className="mt-8 rounded-md bg-amber-800 px-10 py-4 text-lg font-medium text-stone-50 hover:bg-amber-900">
                Set Up Monthly Giving
              </button>
            </div>
          </div>
        </section>

        {/* Other Ways to Give */}
        <section className="py-20 bg-stone-100">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="font-serif text-4xl font-bold text-stone-900 text-center">Other Ways to Give</h2>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <div className="bg-stone-50 rounded-lg p-8 text-center">
                <div className="text-5xl mb-4">🎁</div>
                <h3 className="text-2xl font-bold text-stone-900">Donate Supplies</h3>
                <p className="mt-3 text-stone-700 leading-relaxed">
                  We accept donations of food, toys, bedding, and medical supplies. Check our wish list for current
                  needs.
                </p>
                <Link href="/wishlist" className="mt-4 inline-block text-amber-800 font-semibold hover:text-amber-900">
                  View Wish List →
                </Link>
              </div>

              <div className="bg-stone-50 rounded-lg p-8 text-center">
                <div className="text-5xl mb-4">🏢</div>
                <h3 className="text-2xl font-bold text-stone-900">Corporate Matching</h3>
                <p className="mt-3 text-stone-700 leading-relaxed">
                  Many employers will match your donation. Check if your company has a matching gift program to double
                  your impact.
                </p>
                <Link href="/corporate" className="mt-4 inline-block text-amber-800 font-semibold hover:text-amber-900">
                  Learn More →
                </Link>
              </div>

              <div className="bg-stone-50 rounded-lg p-8 text-center">
                <div className="text-5xl mb-4">📜</div>
                <h3 className="text-2xl font-bold text-stone-900">Planned Giving</h3>
                <p className="mt-3 text-stone-700 leading-relaxed">
                  Leave a legacy by including Texas Rescue Network in your estate planning. Contact us to learn about
                  planned giving options.
                </p>
                <Link href="/legacy" className="mt-4 inline-block text-amber-800 font-semibold hover:text-amber-900">
                  Legacy Giving →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Tax Information */}
        <section className="py-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="bg-amber-50 border-l-4 border-amber-800 p-8">
              <h3 className="text-2xl font-bold text-stone-900">Tax-Deductible Donations</h3>
              <p className="mt-4 text-lg text-stone-700 leading-relaxed">
                Texas Rescue Network is a registered 501(c)(3) nonprofit organization. All donations are tax-deductible
                to the fullest extent allowed by law. Tax ID: 12-3456789. You will receive a receipt for your records
                after making your donation.
              </p>
            </div>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="bg-amber-800 py-16 text-stone-50">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="font-serif text-4xl font-bold text-center mb-12">Your Donations in Action</h2>
            <div className="grid gap-8 md:grid-cols-4 text-center">
              <div>
                <div className="text-5xl font-bold">487</div>
                <p className="mt-2 text-lg">Animals Rescued in 2024</p>
              </div>
              <div>
                <div className="text-5xl font-bold">1,240</div>
                <p className="mt-2 text-lg">Vet Appointments Provided</p>
              </div>
              <div>
                <div className="text-5xl font-bold">89</div>
                <p className="mt-2 text-lg">Emergency Surgeries</p>
              </div>
              <div>
                <div className="text-5xl font-bold">352</div>
                <p className="mt-2 text-lg">Successful Adoptions</p>
              </div>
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
