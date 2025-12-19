import Image from "next/image"
import Link from "next/link"

export default function HomePage() {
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

          {/* Mobile menu button */}
          <button className="md:hidden">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative h-[600px] overflow-hidden">
          <Image
            src="/happy-dogs-and-cats-being-rescued.jpg"
            alt="Happy rescued dogs and cats"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900/70 to-stone-900/40" />

          <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4">
            <h1 className="font-serif text-5xl font-bold leading-tight text-stone-50 md:text-6xl">
              Saving Lives,
              <br />
              One Animal at a Time
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-stone-100">
              Texas Rescue Network provides emergency medical care, shelter, and loving homes for abandoned cats and
              dogs across Texas. Every animal deserves a second chance.
            </p>
            <div className="mt-8 flex gap-4">
              <Link
                href="/animals"
                className="rounded-md bg-amber-800 px-8 py-3 text-lg font-medium text-stone-50 hover:bg-amber-900"
              >
                Meet Our Animals
              </Link>
              <Link
                href="/donate"
                className="rounded-md border-2 border-stone-50 bg-transparent px-8 py-3 text-lg font-medium text-stone-50 hover:bg-stone-50/10"
              >
                How to Help
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Animals */}
        <section className="bg-stone-100 py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center">
              <h2 className="font-serif text-4xl font-bold text-stone-900">Animals Looking for Forever Homes</h2>
              <p className="mt-4 text-lg text-stone-600">
                Meet some of our wonderful cats and dogs waiting to find their perfect match
              </p>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {/* Animal Card 1 */}
              <div className="overflow-hidden rounded-lg bg-stone-50 shadow-md">
                <div className="relative h-64">
                  <Image
                    src="/golden-retriever-dog-rescue.jpg"
                    alt="Max - Golden Retriever"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-stone-900">Max</h3>
                  <p className="mt-1 text-amber-800">Golden Retriever • 3 years old</p>
                  <p className="mt-3 text-stone-600">
                    Friendly and energetic! Max loves playing fetch and going on long walks. Great with kids and other
                    dogs.
                  </p>
                  <Link
                    href="/animals/max"
                    className="mt-4 inline-block rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900"
                  >
                    Meet Max
                  </Link>
                </div>
              </div>

              {/* Animal Card 2 */}
              <div className="overflow-hidden rounded-lg bg-stone-50 shadow-md">
                <div className="relative h-64">
                  <Image src="/tabby-cat-rescue.jpg" alt="Luna - Tabby Cat" fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-stone-900">Luna</h3>
                  <p className="mt-1 text-amber-800">Tabby Cat • 2 years old</p>
                  <p className="mt-3 text-stone-600">
                    Sweet and affectionate. Luna enjoys cuddles and sunny windowsills. Perfect for a quiet home.
                  </p>
                  <Link
                    href="/animals/luna"
                    className="mt-4 inline-block rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900"
                  >
                    Meet Luna
                  </Link>
                </div>
              </div>

              {/* Animal Card 3 */}
              <div className="overflow-hidden rounded-lg bg-stone-50 shadow-md">
                <div className="relative h-64">
                  <Image
                    src="/border-collie-dog-rescue.jpg"
                    alt="Bella - Border Collie"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-stone-900">Bella</h3>
                  <p className="mt-1 text-amber-800">Border Collie Mix • 4 years old</p>
                  <p className="mt-3 text-stone-600">
                    Smart and loyal. Bella is well-trained and loves to learn new tricks. Needs an active family.
                  </p>
                  <Link
                    href="/animals/bella"
                    className="mt-4 inline-block rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900"
                  >
                    Meet Bella
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/animals"
                className="inline-block rounded-md border-2 border-amber-800 bg-transparent px-8 py-3 text-lg font-medium text-amber-900 hover:bg-amber-50"
              >
                View All Posts
              </Link>
            </div>
          </div>
        </section>

        {/* Donation Section */}
        <section className="bg-stone-50 py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center">
              <h2 className="font-serif text-4xl font-bold text-stone-900">Your Support Saves Lives</h2>
              <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-stone-600">
                Every contribution, no matter the size, directly impacts animals in crisis. Your donation provides
                immediate veterinary care, life-saving medications, and safe haven for animals who have nowhere else to
                turn.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {/* Donation Card 1 */}
              <div className="rounded-lg bg-stone-100 p-6 text-center">
                <div className="text-3xl font-bold text-amber-900">$25</div>
                <p className="mt-2 text-stone-700">Provides vaccines for 5 animals</p>
              </div>

              {/* Donation Card 2 */}
              <div className="rounded-lg bg-stone-100 p-6 text-center">
                <div className="text-3xl font-bold text-amber-900">$100</div>
                <p className="mt-2 text-stone-700">Covers heartworm treatment for one dog</p>
              </div>

              {/* Donation Card 3 */}
              <div className="rounded-lg bg-stone-100 p-6 text-center">
                <div className="text-3xl font-bold text-amber-900">$500</div>
                <p className="mt-2 text-stone-700">Funds emergency surgery for one animal</p>
              </div>
            </div>

            {/* Large Donation Card */}
            <div className="mx-auto mt-6 max-w-2xl rounded-lg bg-stone-100 p-6 text-center">
              <div className="text-3xl font-bold text-amber-900">$1000</div>
              <p className="mt-2 text-stone-700">Sponsors complete care for a special needs animal</p>
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/donate"
                className="inline-block rounded-md bg-amber-800 px-10 py-4 text-lg font-medium text-stone-50 hover:bg-amber-900"
              >
                Donate Now
              </Link>
              <div className="mt-6">
                <Link href="/monthly" className="text-stone-700 underline hover:text-amber-900">
                  Set up monthly giving →
                </Link>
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
