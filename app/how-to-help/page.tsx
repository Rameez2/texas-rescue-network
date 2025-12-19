import Link from "next/link"

export default function HowToHelpPage() {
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
          <div className="mx-auto max-w-7xl px-4">
            <h1 className="font-serif text-5xl font-bold text-stone-900 text-center">How You Can Help</h1>
            <p className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-stone-700 text-center">
              There are many ways to support our mission and make a difference in the lives of rescue animals. Every
              contribution, big or small, helps save lives.
            </p>
          </div>
        </section>

        {/* Ways to Help Grid */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {/* Adopt */}
              <div className="bg-stone-50 rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">🏠</div>
                <h3 className="font-serif text-2xl font-bold text-stone-900">Adopt a Pet</h3>
                <p className="mt-4 text-stone-700 leading-relaxed">
                  Give a deserving cat or dog a forever home. Browse our available animals and find your perfect match.
                </p>
                <Link
                  href="/animals"
                  className="mt-6 inline-block rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900"
                >
                  Meet Our Animals
                </Link>
              </div>

              {/* Foster */}
              <div className="bg-stone-50 rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">❤️</div>
                <h3 className="font-serif text-2xl font-bold text-stone-900">Become a Foster</h3>
                <p className="mt-4 text-stone-700 leading-relaxed">
                  Provide temporary care for animals in need. Fostering saves lives by freeing up shelter space and
                  giving animals time to heal.
                </p>
                <Link
                  href="/foster"
                  className="mt-6 inline-block rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900"
                >
                  Learn About Fostering
                </Link>
              </div>

              {/* Volunteer */}
              <div className="bg-stone-50 rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">🤝</div>
                <h3 className="font-serif text-2xl font-bold text-stone-900">Volunteer</h3>
                <p className="mt-4 text-stone-700 leading-relaxed">
                  Join our team of dedicated volunteers. Help with events, transport, administrative work, or animal
                  socialization.
                </p>
                <Link
                  href="/volunteer"
                  className="mt-6 inline-block rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900"
                >
                  Volunteer Opportunities
                </Link>
              </div>

              {/* Donate */}
              <div className="bg-stone-50 rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">💰</div>
                <h3 className="font-serif text-2xl font-bold text-stone-900">Make a Donation</h3>
                <p className="mt-4 text-stone-700 leading-relaxed">
                  Financial support helps us provide medical care, food, and shelter. Every dollar goes directly to
                  helping animals.
                </p>
                <Link
                  href="/donate"
                  className="mt-6 inline-block rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900"
                >
                  Donate Now
                </Link>
              </div>

              {/* Sponsor */}
              <div className="bg-stone-50 rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">⭐</div>
                <h3 className="font-serif text-2xl font-bold text-stone-900">Sponsor an Animal</h3>
                <p className="mt-4 text-stone-700 leading-relaxed">
                  Support a specific animal is medical care and daily needs while they wait for their forever home.
                </p>
                <Link
                  href="/sponsor"
                  className="mt-6 inline-block rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900"
                >
                  View Sponsorship Options
                </Link>
              </div>

              {/* Supplies */}
              <div className="bg-stone-50 rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">🎁</div>
                <h3 className="font-serif text-2xl font-bold text-stone-900">Donate Supplies</h3>
                <p className="mt-4 text-stone-700 leading-relaxed">
                  We always need food, toys, bedding, and other supplies. Check our wish list to see what is needed
                  most.
                </p>
                <Link
                  href="/wishlist"
                  className="mt-6 inline-block rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900"
                >
                  View Wish List
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Adoption Process */}
        <section className="bg-stone-100 py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="font-serif text-4xl font-bold text-stone-900 text-center">The Adoption Process</h2>
            <p className="mt-4 text-lg text-stone-700 text-center">
              We have designed our process to ensure the best match between animals and their new families
            </p>

            <div className="mt-12 space-y-8">
              {/* Step 1 */}
              <div className="flex gap-6">
                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-amber-800 text-stone-50 text-xl font-bold">
                  1
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-stone-900">Browse Available Animals</h3>
                  <p className="mt-2 text-lg text-stone-700 leading-relaxed">
                    Visit our Animals in Need page to see all cats and dogs currently available for adoption. Read their
                    profiles to learn about their personalities and needs.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-6">
                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-amber-800 text-stone-50 text-xl font-bold">
                  2
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-stone-900">Submit an Application</h3>
                  <p className="mt-2 text-lg text-stone-700 leading-relaxed">
                    Fill out our adoption application online or in person. We will ask about your living situation,
                    experience with pets, and what you are looking for in a companion.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-6">
                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-amber-800 text-stone-50 text-xl font-bold">
                  3
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-stone-900">Meet and Greet</h3>
                  <p className="mt-2 text-lg text-stone-700 leading-relaxed">
                    Once approved, we will schedule a meeting with your potential new pet. Bring your family and any
                    current pets to ensure everyone is compatible.
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex gap-6">
                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-amber-800 text-stone-50 text-xl font-bold">
                  4
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-stone-900">Home Visit</h3>
                  <p className="mt-2 text-lg text-stone-700 leading-relaxed">
                    A volunteer will conduct a brief home visit to ensure your space is safe and suitable for your new
                    pet.
                  </p>
                </div>
              </div>

              {/* Step 5 */}
              <div className="flex gap-6">
                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-amber-800 text-stone-50 text-xl font-bold">
                  5
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-stone-900">Finalize Adoption</h3>
                  <p className="mt-2 text-lg text-stone-700 leading-relaxed">
                    Complete the adoption paperwork and pay the adoption fee. All our animals are spayed/neutered,
                    vaccinated, and microchipped before going home.
                  </p>
                </div>
              </div>

              {/* Step 6 */}
              <div className="flex gap-6">
                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-amber-800 text-stone-50 text-xl font-bold">
                  6
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-stone-900">Welcome Home!</h3>
                  <p className="mt-2 text-lg text-stone-700 leading-relaxed">
                    Take your new family member home! We provide ongoing support and resources to ensure a successful
                    transition.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Volunteer Opportunities */}
        <section className="py-20">
          <div className="mx-auto max-w-5xl px-4">
            <h2 className="font-serif text-4xl font-bold text-stone-900 text-center">Volunteer Opportunities</h2>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="border-l-4 border-amber-800 pl-6 py-4">
                <h3 className="text-xl font-bold text-stone-900">Animal Socialization</h3>
                <p className="mt-2 text-stone-700">
                  Spend time with our cats and dogs, helping them become comfortable around people and other animals.
                </p>
              </div>

              <div className="border-l-4 border-amber-800 pl-6 py-4">
                <h3 className="text-xl font-bold text-stone-900">Transport</h3>
                <p className="mt-2 text-stone-700">
                  Help transport animals to vet appointments, adoption events, and foster homes.
                </p>
              </div>

              <div className="border-l-4 border-amber-800 pl-6 py-4">
                <h3 className="text-xl font-bold text-stone-900">Event Support</h3>
                <p className="mt-2 text-stone-700">
                  Assist at adoption events, fundraisers, and community outreach activities.
                </p>
              </div>

              <div className="border-l-4 border-amber-800 pl-6 py-4">
                <h3 className="text-xl font-bold text-stone-900">Administrative Help</h3>
                <p className="mt-2 text-stone-700">
                  Provide office support, help with applications, update social media, or assist with communications.
                </p>
              </div>

              <div className="border-l-4 border-amber-800 pl-6 py-4">
                <h3 className="text-xl font-bold text-stone-900">Photography</h3>
                <p className="mt-2 text-stone-700">
                  Take photos of our animals to help them get adopted faster through appealing online listings.
                </p>
              </div>

              <div className="border-l-4 border-amber-800 pl-6 py-4">
                <h3 className="text-xl font-bold text-stone-900">Fundraising</h3>
                <p className="mt-2 text-stone-700">
                  Help organize and run fundraising campaigns, grants, and donation drives.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-amber-800 py-16 text-stone-50">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="font-serif text-4xl font-bold">Ready to Make a Difference?</h2>
            <p className="mt-4 text-xl leading-relaxed">
              Whether you adopt, foster, volunteer, or donate, you are part of saving lives.
            </p>
            <div className="mt-8 flex gap-4 justify-center flex-wrap">
              <Link
                href="/animals"
                className="rounded-md bg-stone-50 px-8 py-3 text-lg font-medium text-amber-900 hover:bg-stone-100"
              >
                Start Your Journey
              </Link>
              <Link
                href="/contact"
                className="rounded-md border-2 border-stone-50 bg-transparent px-8 py-3 text-lg font-medium text-stone-50 hover:bg-stone-50/10"
              >
                Contact Us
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
