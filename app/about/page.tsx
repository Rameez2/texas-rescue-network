import Image from "next/image"
import Link from "next/link"

export default function AboutPage() {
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
            <Link href="/about" className="text-amber-900 font-semibold">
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
            <h1 className="font-serif text-5xl font-bold text-stone-900 text-center">About Texas Rescue Network</h1>
            <p className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-stone-700 text-center">
              Since 2010, we have been dedicated to rescuing, rehabilitating, and rehoming cats and dogs across Texas.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid gap-12 md:grid-cols-2 items-center">
              <div>
                <h2 className="font-serif text-4xl font-bold text-stone-900">Our Mission</h2>
                <p className="mt-6 text-lg leading-relaxed text-stone-700">
                  Texas Rescue Network is committed to providing emergency medical care, shelter, and loving homes for
                  abandoned and neglected cats and dogs throughout Texas. We believe every animal deserves a second
                  chance at a happy, healthy life.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-stone-700">
                  Our network of dedicated volunteers and foster families works tirelessly to rescue animals from
                  high-kill shelters, provide necessary medical treatment, and match them with their perfect forever
                  homes.
                </p>
              </div>
              <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/rescue-team-with-animals.jpg"
                  alt="Rescue team with animals"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-amber-800 py-16 text-stone-50">
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid gap-8 md:grid-cols-4 text-center">
              <div>
                <div className="text-5xl font-bold">2,500+</div>
                <p className="mt-2 text-lg">Animals Rescued</p>
              </div>
              <div>
                <div className="text-5xl font-bold">1,800+</div>
                <p className="mt-2 text-lg">Successful Adoptions</p>
              </div>
              <div>
                <div className="text-5xl font-bold">200+</div>
                <p className="mt-2 text-lg">Active Volunteers</p>
              </div>
              <div>
                <div className="text-5xl font-bold">15</div>
                <p className="mt-2 text-lg">Years of Service</p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-stone-100">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="font-serif text-4xl font-bold text-stone-900 text-center">Our Team</h2>
            <p className="mt-4 text-lg text-stone-600 text-center max-w-3xl mx-auto">
              Meet the passionate individuals who make our rescue work possible
            </p>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <div className="text-center">
                <div className="relative h-64 w-64 mx-auto rounded-full overflow-hidden">
                  <Image src="/team-member-sarah.jpg" alt="Sarah Johnson" fill className="object-cover" />
                </div>
                <h3 className="mt-6 text-2xl font-bold text-stone-900">Sarah Johnson</h3>
                <p className="mt-1 text-amber-800">Founder & Director</p>
                <p className="mt-3 text-stone-600">
                  Sarah founded Texas Rescue Network after years of volunteer work at local shelters.
                </p>
              </div>

              <div className="text-center">
                <div className="relative h-64 w-64 mx-auto rounded-full overflow-hidden">
                  <Image src="/team-member-michael.jpg" alt="Michael Chen" fill className="object-cover" />
                </div>
                <h3 className="mt-6 text-2xl font-bold text-stone-900">Dr. Michael Chen</h3>
                <p className="mt-1 text-amber-800">Veterinary Director</p>
                <p className="mt-3 text-stone-600">
                  Dr. Chen provides medical oversight and ensures all animals receive proper care.
                </p>
              </div>

              <div className="text-center">
                <div className="relative h-64 w-64 mx-auto rounded-full overflow-hidden">
                  <Image src="/team-member-maria.jpg" alt="Maria Rodriguez" fill className="object-cover" />
                </div>
                <h3 className="mt-6 text-2xl font-bold text-stone-900">Maria Rodriguez</h3>
                <p className="mt-1 text-amber-800">Foster Coordinator</p>
                <p className="mt-3 text-stone-600">
                  Maria manages our foster program and matches animals with loving temporary homes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="font-serif text-4xl font-bold text-stone-900 text-center">Our Values</h2>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <div className="bg-stone-100 rounded-lg p-8">
                <div className="text-4xl mb-4">🐾</div>
                <h3 className="text-2xl font-bold text-stone-900">Compassion</h3>
                <p className="mt-4 text-stone-700 leading-relaxed">
                  Every animal receives individualized care and attention based on their unique needs.
                </p>
              </div>

              <div className="bg-stone-100 rounded-lg p-8">
                <div className="text-4xl mb-4">❤️</div>
                <h3 className="text-2xl font-bold text-stone-900">Commitment</h3>
                <p className="mt-4 text-stone-700 leading-relaxed">
                  We never give up on an animal, no matter how long it takes to find the right home.
                </p>
              </div>

              <div className="bg-stone-100 rounded-lg p-8">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="text-2xl font-bold text-stone-900">Community</h3>
                <p className="mt-4 text-stone-700 leading-relaxed">
                  We work together with volunteers, fosters, and adopters to create lasting change.
                </p>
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
