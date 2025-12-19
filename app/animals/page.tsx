import Image from "next/image"
import Link from "next/link"

export default function AnimalsPage() {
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
            <Link href="/animals" className="text-amber-900 font-semibold">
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
            <h1 className="font-serif text-5xl font-bold text-stone-900 text-center">Meet Our Animals</h1>
            <p className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-stone-700 text-center">
              Each of these wonderful cats and dogs is looking for a loving forever home. Browse our available animals
              and find your perfect match.
            </p>
          </div>
        </section>

        {/* Filter Section */}
        <section className="border-b bg-stone-50 py-6">
          <div className="mx-auto max-w-7xl px-4">
            <div className="flex flex-wrap gap-4">
              <button className="rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900">
                All Animals
              </button>
              <button className="rounded-md border border-stone-300 bg-stone-50 px-6 py-2 text-stone-700 hover:bg-stone-100">
                Dogs
              </button>
              <button className="rounded-md border border-stone-300 bg-stone-50 px-6 py-2 text-stone-700 hover:bg-stone-100">
                Cats
              </button>
              <button className="rounded-md border border-stone-300 bg-stone-50 px-6 py-2 text-stone-700 hover:bg-stone-100">
                Puppies & Kittens
              </button>
              <button className="rounded-md border border-stone-300 bg-stone-50 px-6 py-2 text-stone-700 hover:bg-stone-100">
                Special Needs
              </button>
            </div>
          </div>
        </section>

        {/* Animals Grid */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {/* Animal Card 1 */}
              <div className="overflow-hidden rounded-lg bg-stone-50 shadow-md hover:shadow-lg transition-shadow">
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
                  <p className="mt-1 text-amber-800">Golden Retriever • Male • 3 years old</p>
                  <p className="mt-3 text-stone-600 leading-relaxed">
                    Friendly and energetic! Max loves playing fetch and going on long walks. Great with kids and other
                    dogs.
                  </p>
                  <div className="mt-4 flex gap-2">
                    <span className="rounded bg-amber-100 px-3 py-1 text-sm text-amber-900">Good with kids</span>
                    <span className="rounded bg-amber-100 px-3 py-1 text-sm text-amber-900">Active</span>
                  </div>
                  <Link
                    href="/animals/max"
                    className="mt-4 inline-block rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900"
                  >
                    Learn More
                  </Link>
                </div>
              </div>

              {/* Animal Card 2 */}
              <div className="overflow-hidden rounded-lg bg-stone-50 shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-64">
                  <Image src="/tabby-cat-rescue.jpg" alt="Luna - Tabby Cat" fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-stone-900">Luna</h3>
                  <p className="mt-1 text-amber-800">Tabby Cat • Female • 2 years old</p>
                  <p className="mt-3 text-stone-600 leading-relaxed">
                    Sweet and affectionate. Luna enjoys cuddles and sunny windowsills. Perfect for a quiet home.
                  </p>
                  <div className="mt-4 flex gap-2">
                    <span className="rounded bg-amber-100 px-3 py-1 text-sm text-amber-900">Cuddly</span>
                    <span className="rounded bg-amber-100 px-3 py-1 text-sm text-amber-900">Indoor</span>
                  </div>
                  <Link
                    href="/animals/luna"
                    className="mt-4 inline-block rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900"
                  >
                    Learn More
                  </Link>
                </div>
              </div>

              {/* Animal Card 3 */}
              <div className="overflow-hidden rounded-lg bg-stone-50 shadow-md hover:shadow-lg transition-shadow">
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
                  <p className="mt-1 text-amber-800">Border Collie Mix • Female • 4 years old</p>
                  <p className="mt-3 text-stone-600 leading-relaxed">
                    Smart and loyal. Bella is well-trained and loves to learn new tricks. Needs an active family.
                  </p>
                  <div className="mt-4 flex gap-2">
                    <span className="rounded bg-amber-100 px-3 py-1 text-sm text-amber-900">Trained</span>
                    <span className="rounded bg-amber-100 px-3 py-1 text-sm text-amber-900">Smart</span>
                  </div>
                  <Link
                    href="/animals/bella"
                    className="mt-4 inline-block rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900"
                  >
                    Learn More
                  </Link>
                </div>
              </div>

              {/* Animal Card 4 */}
              <div className="overflow-hidden rounded-lg bg-stone-50 shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-64">
                  <Image src="/beagle-dog-rescue.jpg" alt="Charlie - Beagle" fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-stone-900">Charlie</h3>
                  <p className="mt-1 text-amber-800">Beagle • Male • 5 years old</p>
                  <p className="mt-3 text-stone-600 leading-relaxed">
                    Happy-go-lucky boy who loves everyone he meets. Charlie is great with children and other pets.
                  </p>
                  <div className="mt-4 flex gap-2">
                    <span className="rounded bg-amber-100 px-3 py-1 text-sm text-amber-900">Friendly</span>
                    <span className="rounded bg-amber-100 px-3 py-1 text-sm text-amber-900">Social</span>
                  </div>
                  <Link
                    href="/animals/charlie"
                    className="mt-4 inline-block rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900"
                  >
                    Learn More
                  </Link>
                </div>
              </div>

              {/* Animal Card 5 */}
              <div className="overflow-hidden rounded-lg bg-stone-50 shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-64">
                  <Image src="/siamese-cat-rescue.jpg" alt="Milo - Siamese Cat" fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-stone-900">Milo</h3>
                  <p className="mt-1 text-amber-800">Siamese Cat • Male • 1 year old</p>
                  <p className="mt-3 text-stone-600 leading-relaxed">
                    Playful and talkative. Milo loves interactive toys and chatting with his humans.
                  </p>
                  <div className="mt-4 flex gap-2">
                    <span className="rounded bg-amber-100 px-3 py-1 text-sm text-amber-900">Vocal</span>
                    <span className="rounded bg-amber-100 px-3 py-1 text-sm text-amber-900">Playful</span>
                  </div>
                  <Link
                    href="/animals/milo"
                    className="mt-4 inline-block rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900"
                  >
                    Learn More
                  </Link>
                </div>
              </div>

              {/* Animal Card 6 */}
              <div className="overflow-hidden rounded-lg bg-stone-50 shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-64">
                  <Image src="/husky-dog-rescue.jpg" alt="Sasha - Husky" fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-stone-900">Sasha</h3>
                  <p className="mt-1 text-amber-800">Siberian Husky • Female • 3 years old</p>
                  <p className="mt-3 text-stone-600 leading-relaxed">
                    Beautiful and energetic! Sasha needs an experienced owner and plenty of exercise.
                  </p>
                  <div className="mt-4 flex gap-2">
                    <span className="rounded bg-amber-100 px-3 py-1 text-sm text-amber-900">High energy</span>
                    <span className="rounded bg-amber-100 px-3 py-1 text-sm text-amber-900">Active</span>
                  </div>
                  <Link
                    href="/animals/sasha"
                    className="mt-4 inline-block rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900"
                  >
                    Learn More
                  </Link>
                </div>
              </div>

              {/* Animal Card 7 */}
              <div className="overflow-hidden rounded-lg bg-stone-50 shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-64">
                  <Image src="/black-cat-rescue.jpg" alt="Shadow - Black Cat" fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-stone-900">Shadow</h3>
                  <p className="mt-1 text-amber-800">Domestic Shorthair • Male • 7 years old</p>
                  <p className="mt-3 text-stone-600 leading-relaxed">
                    Gentle senior cat who loves quiet companionship. Shadow is perfect for a calm household.
                  </p>
                  <div className="mt-4 flex gap-2">
                    <span className="rounded bg-amber-100 px-3 py-1 text-sm text-amber-900">Senior</span>
                    <span className="rounded bg-amber-100 px-3 py-1 text-sm text-amber-900">Calm</span>
                  </div>
                  <Link
                    href="/animals/shadow"
                    className="mt-4 inline-block rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900"
                  >
                    Learn More
                  </Link>
                </div>
              </div>

              {/* Animal Card 8 */}
              <div className="overflow-hidden rounded-lg bg-stone-50 shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-64">
                  <Image src="/german-shepherd-rescue.jpg" alt="Rex - German Shepherd" fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-stone-900">Rex</h3>
                  <p className="mt-1 text-amber-800">German Shepherd • Male • 4 years old</p>
                  <p className="mt-3 text-stone-600 leading-relaxed">
                    Loyal and protective. Rex is looking for an experienced owner who can provide structure and
                    training.
                  </p>
                  <div className="mt-4 flex gap-2">
                    <span className="rounded bg-amber-100 px-3 py-1 text-sm text-amber-900">Loyal</span>
                    <span className="rounded bg-amber-100 px-3 py-1 text-sm text-amber-900">Protective</span>
                  </div>
                  <Link
                    href="/animals/rex"
                    className="mt-4 inline-block rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900"
                  >
                    Learn More
                  </Link>
                </div>
              </div>

              {/* Animal Card 9 */}
              <div className="overflow-hidden rounded-lg bg-stone-50 shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-64">
                  <Image src="/calico-cat-rescue.jpg" alt="Patches - Calico Cat" fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-stone-900">Patches</h3>
                  <p className="mt-1 text-amber-800">Calico Cat • Female • 6 months old</p>
                  <p className="mt-3 text-stone-600 leading-relaxed">
                    Adorable kitten with lots of personality! Patches loves to play and explore everything.
                  </p>
                  <div className="mt-4 flex gap-2">
                    <span className="rounded bg-amber-100 px-3 py-1 text-sm text-amber-900">Kitten</span>
                    <span className="rounded bg-amber-100 px-3 py-1 text-sm text-amber-900">Energetic</span>
                  </div>
                  <Link
                    href="/animals/patches"
                    className="mt-4 inline-block rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-stone-100 py-16">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="font-serif text-4xl font-bold text-stone-900">Ready to Adopt?</h2>
            <p className="mt-4 text-lg text-stone-700 leading-relaxed">
              Our adoption process is designed to find the perfect match for both you and your new companion. Contact us
              to start your adoption journey today!
            </p>
            <div className="mt-8 flex gap-4 justify-center flex-wrap">
              <Link
                href="/how-to-help"
                className="rounded-md bg-amber-800 px-8 py-3 text-lg font-medium text-stone-50 hover:bg-amber-900"
              >
                Adoption Process
              </Link>
              <Link
                href="/contact"
                className="rounded-md border-2 border-amber-800 bg-transparent px-8 py-3 text-lg font-medium text-amber-900 hover:bg-amber-50"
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
