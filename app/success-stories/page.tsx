import Image from "next/image"
import Link from "next/link"

export default function SuccessStoriesPage() {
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
            <Link href="/success-stories" className="text-amber-900 font-semibold">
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
            <h1 className="font-serif text-5xl font-bold text-stone-900 text-center">Success Stories</h1>
            <p className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-stone-700 text-center">
              Heartwarming tales of rescue, recovery, and forever homes. These stories showcase the incredible
              transformations that happen when animals receive the care and love they deserve.
            </p>
          </div>
        </section>

        {/* Success Stories */}
        <section className="py-20">
          <div className="mx-auto max-w-5xl px-4 space-y-16">
            {/* Story 1 */}
            <div className="grid gap-8 md:grid-cols-2 items-center">
              <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/success-story-buddy.jpg"
                  alt="Buddy - Golden Retriever success story"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="font-serif text-3xl font-bold text-stone-900">Buddy Finds His Forever Family</h2>
                <p className="mt-2 text-amber-800 font-medium">Golden Retriever • Adopted December 2024</p>
                <p className="mt-4 text-lg leading-relaxed text-stone-700">
                  Buddy was found wandering the streets of Houston, malnourished and scared. After months of medical
                  treatment and rehabilitation with our amazing foster family, Buddy transformed into the happy, playful
                  dog he was meant to be.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-stone-700">
                  The Martinez family fell in love with Buddy at first sight. Today, Buddy enjoys playing fetch in his
                  backyard, going on hiking trips, and snuggling with his new family every evening.
                </p>
              </div>
            </div>

            {/* Story 2 */}
            <div className="grid gap-8 md:grid-cols-2 items-center">
              <div className="order-2 md:order-1">
                <h2 className="font-serif text-3xl font-bold text-stone-900">Whiskers: A Second Chance</h2>
                <p className="mt-2 text-amber-800 font-medium">Senior Cat • Adopted November 2024</p>
                <p className="mt-4 text-lg leading-relaxed text-stone-700">
                  At 12 years old, Whiskers was surrendered to a shelter when his owner moved. Senior cats often
                  struggle to find homes, but we knew Whiskers deserved a loving family for his golden years.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-stone-700">
                  After just two weeks, retired teacher Mrs. Thompson adopted Whiskers. He now spends his days basking
                  in sunny windows and keeping her company while she reads. It is never too late for a happy ending.
                </p>
              </div>
              <div className="relative h-96 rounded-lg overflow-hidden shadow-lg order-1 md:order-2">
                <Image
                  src="/success-story-whiskers.jpg"
                  alt="Whiskers - Senior cat success story"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Story 3 */}
            <div className="grid gap-8 md:grid-cols-2 items-center">
              <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/success-story-rosie.jpg"
                  alt="Rosie - Pit Bull success story"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="font-serif text-3xl font-bold text-stone-900">Rosie Overcomes the Odds</h2>
                <p className="mt-2 text-amber-800 font-medium">Pit Bull Mix • Adopted October 2024</p>
                <p className="mt-4 text-lg leading-relaxed text-stone-700">
                  Rosie was rescued from a neglectful situation and required surgery for a broken leg. Despite her rough
                  start, Rosie never lost her gentle spirit and love for people.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-stone-700">
                  The Johnson family saw past breed stereotypes and recognized Rosie is incredible potential. Now fully
                  healed, Rosie is a certified therapy dog who visits hospitals and nursing homes, bringing joy to
                  everyone she meets.
                </p>
              </div>
            </div>

            {/* Story 4 */}
            <div className="grid gap-8 md:grid-cols-2 items-center">
              <div className="order-2 md:order-1">
                <h2 className="font-serif text-3xl font-bold text-stone-900">The Kitten Trio</h2>
                <p className="mt-2 text-amber-800 font-medium">Three Kittens • Adopted September 2024</p>
                <p className="mt-4 text-lg leading-relaxed text-stone-700">
                  Luna, Star, and Moon were found abandoned in a box when they were just three weeks old. They required
                  round-the-clock bottle feeding and intensive care to survive.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-stone-700">
                  Thanks to our dedicated foster volunteers, all three kittens thrived. They were adopted together by
                  the Chen family, who could not imagine separating this bonded trio. They now rule their home with
                  playful antics and endless purrs.
                </p>
              </div>
              <div className="relative h-96 rounded-lg overflow-hidden shadow-lg order-1 md:order-2">
                <Image
                  src="/success-story-kittens.jpg"
                  alt="Three kittens success story"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-amber-800 py-16 text-stone-50">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="font-serif text-4xl font-bold">Be Part of Someone is Success Story</h2>
            <p className="mt-4 text-xl leading-relaxed">
              Every adoption, foster, donation, and volunteer hour helps create more happy endings like these.
            </p>
            <div className="mt-8 flex gap-4 justify-center flex-wrap">
              <Link
                href="/animals"
                className="rounded-md bg-stone-50 px-8 py-3 text-lg font-medium text-amber-900 hover:bg-stone-100"
              >
                Meet Available Animals
              </Link>
              <Link
                href="/donate"
                className="rounded-md border-2 border-stone-50 bg-transparent px-8 py-3 text-lg font-medium text-stone-50 hover:bg-stone-50/10"
              >
                Support Our Mission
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
