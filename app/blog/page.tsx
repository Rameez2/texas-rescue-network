import Image from "next/image"
import Link from "next/link"

export default function BlogPage() {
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
            <Link href="/blog" className="text-amber-900 font-semibold">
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
            <h1 className="font-serif text-5xl font-bold text-stone-900 text-center">Blog & Updates</h1>
            <p className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-stone-700 text-center">
              Stay informed with rescue stories, pet care tips, adoption advice, and the latest news from Texas Rescue
              Network.
            </p>
          </div>
        </section>

        {/* Featured Post */}
        <section className="py-12 bg-stone-50">
          <div className="mx-auto max-w-7xl px-4">
            <div className="bg-stone-100 rounded-lg overflow-hidden shadow-lg">
              <div className="grid md:grid-cols-2">
                <div className="relative h-96 md:h-auto">
                  <Image
                    src="/blog-featured-winter-care.jpg"
                    alt="Winter care for pets"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <span className="text-sm font-semibold text-amber-800 uppercase">Featured Post</span>
                  <h2 className="mt-2 font-serif text-3xl font-bold text-stone-900">
                    Essential Winter Care Tips for Your Rescue Pet
                  </h2>
                  <p className="mt-4 text-lg text-stone-700 leading-relaxed">
                    As temperatures drop across Texas, it is important to keep your newly adopted pets safe and warm.
                    Learn about proper winter care, from indoor heating to paw protection.
                  </p>
                  <div className="mt-4 text-sm text-stone-600">
                    <span>December 18, 2024</span> • <span>5 min read</span>
                  </div>
                  <Link
                    href="/blog/winter-care-tips"
                    className="mt-6 inline-block rounded-md bg-amber-800 px-8 py-3 text-stone-50 hover:bg-amber-900 w-fit"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {/* Blog Post 1 */}
              <div className="bg-stone-50 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-56">
                  <Image src="/blog-adoption-process.jpg" alt="Adoption process guide" fill className="object-cover" />
                </div>
                <div className="p-6">
                  <span className="text-sm font-semibold text-amber-800 uppercase">Adoption Guide</span>
                  <h3 className="mt-2 text-2xl font-bold text-stone-900">What to Expect During the Adoption Process</h3>
                  <p className="mt-3 text-stone-700 leading-relaxed">
                    A comprehensive guide walking you through each step of adopting a rescue animal, from application to
                    bringing your new pet home.
                  </p>
                  <div className="mt-4 text-sm text-stone-600">
                    <span>December 15, 2024</span> • <span>8 min read</span>
                  </div>
                  <Link
                    href="/blog/adoption-process"
                    className="mt-4 inline-block text-amber-800 font-semibold hover:text-amber-900"
                  >
                    Read More →
                  </Link>
                </div>
              </div>

              {/* Blog Post 2 */}
              <div className="bg-stone-50 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-56">
                  <Image src="/blog-senior-pets.jpg" alt="Senior pets benefits" fill className="object-cover" />
                </div>
                <div className="p-6">
                  <span className="text-sm font-semibold text-amber-800 uppercase">Pet Care</span>
                  <h3 className="mt-2 text-2xl font-bold text-stone-900">Why Senior Pets Make Amazing Companions</h3>
                  <p className="mt-3 text-stone-700 leading-relaxed">
                    Discover the unique benefits of adopting senior cats and dogs, including their calm temperament and
                    grateful nature.
                  </p>
                  <div className="mt-4 text-sm text-stone-600">
                    <span>December 12, 2024</span> • <span>6 min read</span>
                  </div>
                  <Link
                    href="/blog/senior-pets"
                    className="mt-4 inline-block text-amber-800 font-semibold hover:text-amber-900"
                  >
                    Read More →
                  </Link>
                </div>
              </div>

              {/* Blog Post 3 */}
              <div className="bg-stone-50 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-56">
                  <Image src="/blog-first-week.jpg" alt="First week with new pet" fill className="object-cover" />
                </div>
                <div className="p-6">
                  <span className="text-sm font-semibold text-amber-800 uppercase">New Adopters</span>
                  <h3 className="mt-2 text-2xl font-bold text-stone-900">
                    Surviving the First Week with Your New Rescue
                  </h3>
                  <p className="mt-3 text-stone-700 leading-relaxed">
                    Essential tips for helping your newly adopted pet adjust to their forever home during those crucial
                    first days.
                  </p>
                  <div className="mt-4 text-sm text-stone-600">
                    <span>December 8, 2024</span> • <span>7 min read</span>
                  </div>
                  <Link
                    href="/blog/first-week"
                    className="mt-4 inline-block text-amber-800 font-semibold hover:text-amber-900"
                  >
                    Read More →
                  </Link>
                </div>
              </div>

              {/* Blog Post 4 */}
              <div className="bg-stone-50 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-56">
                  <Image src="/blog-fostering.jpg" alt="Fostering guide" fill className="object-cover" />
                </div>
                <div className="p-6">
                  <span className="text-sm font-semibold text-amber-800 uppercase">Volunteer</span>
                  <h3 className="mt-2 text-2xl font-bold text-stone-900">
                    How to Become a Foster Parent for Rescue Animals
                  </h3>
                  <p className="mt-3 text-stone-700 leading-relaxed">
                    Learn about the rewarding experience of fostering and how you can provide temporary homes for
                    animals in need.
                  </p>
                  <div className="mt-4 text-sm text-stone-600">
                    <span>December 5, 2024</span> • <span>10 min read</span>
                  </div>
                  <Link
                    href="/blog/fostering"
                    className="mt-4 inline-block text-amber-800 font-semibold hover:text-amber-900"
                  >
                    Read More →
                  </Link>
                </div>
              </div>

              {/* Blog Post 5 */}
              <div className="bg-stone-50 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-56">
                  <Image src="/blog-health-checkup.jpg" alt="Pet health checkup" fill className="object-cover" />
                </div>
                <div className="p-6">
                  <span className="text-sm font-semibold text-amber-800 uppercase">Health</span>
                  <h3 className="mt-2 text-2xl font-bold text-stone-900">
                    Understanding Your Rescue Pet is Medical History
                  </h3>
                  <p className="mt-3 text-stone-700 leading-relaxed">
                    What you need to know about your adopted pet is veterinary records, vaccinations, and ongoing health
                    needs.
                  </p>
                  <div className="mt-4 text-sm text-stone-600">
                    <span>December 1, 2024</span> • <span>9 min read</span>
                  </div>
                  <Link
                    href="/blog/medical-history"
                    className="mt-4 inline-block text-amber-800 font-semibold hover:text-amber-900"
                  >
                    Read More →
                  </Link>
                </div>
              </div>

              {/* Blog Post 6 */}
              <div className="bg-stone-50 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-56">
                  <Image src="/blog-training-tips.jpg" alt="Training tips" fill className="object-cover" />
                </div>
                <div className="p-6">
                  <span className="text-sm font-semibold text-amber-800 uppercase">Training</span>
                  <h3 className="mt-2 text-2xl font-bold text-stone-900">
                    Positive Reinforcement Training for Rescue Dogs
                  </h3>
                  <p className="mt-3 text-stone-700 leading-relaxed">
                    Build trust and teach good behaviors using positive training methods that work especially well with
                    rescue animals.
                  </p>
                  <div className="mt-4 text-sm text-stone-600">
                    <span>November 28, 2024</span> • <span>12 min read</span>
                  </div>
                  <Link
                    href="/blog/training-tips"
                    className="mt-4 inline-block text-amber-800 font-semibold hover:text-amber-900"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            </div>

            {/* Pagination */}
            <div className="mt-16 flex justify-center gap-2">
              <button className="rounded-md bg-amber-800 px-4 py-2 text-stone-50 hover:bg-amber-900">1</button>
              <button className="rounded-md border border-stone-300 bg-stone-50 px-4 py-2 text-stone-700 hover:bg-stone-100">
                2
              </button>
              <button className="rounded-md border border-stone-300 bg-stone-50 px-4 py-2 text-stone-700 hover:bg-stone-100">
                3
              </button>
              <button className="rounded-md border border-stone-300 bg-stone-50 px-4 py-2 text-stone-700 hover:bg-stone-100">
                Next →
              </button>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="bg-amber-800 py-16 text-stone-50">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="font-serif text-4xl font-bold">Stay Updated</h2>
            <p className="mt-4 text-xl leading-relaxed">
              Subscribe to our newsletter for the latest rescue stories, pet care tips, and adoption announcements.
            </p>
            <div className="mt-8 flex gap-4 justify-center flex-wrap max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-md px-4 py-3 text-stone-900 min-w-64"
              />
              <button className="rounded-md bg-stone-50 px-8 py-3 font-medium text-amber-900 hover:bg-stone-100">
                Subscribe
              </button>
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
