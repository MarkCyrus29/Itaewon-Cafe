export function About() {
  return (
    <section id="about" className="scroll-mt-8 py-20 px-6 bg-[#faf9f7]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs tracking-widest uppercase text-[#8b7355] mb-4">
            Our Story
          </p>
          <h2 className="font-serif text-5xl font-bold text-gray-900 mb-8">
            A Taste of Seoul in Batangas
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            Inspired by the vibrant café culture of Seoul's Itaewon district, we
            created a space where quality coffee meets warm hospitality. Our
            café blends Korean minimalist aesthetics with the welcoming charm of
            a neighborhood gathering spot.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            Every cup is crafted with care using locally sourced beans and
            time-honored techniques. From our signature matcha lattes to freshly
            baked Korean-inspired pastries, we invite you to slow down, savor
            the moment, and feel at home.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 mt-20">
          <div className="text-center">
            <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">
              Quality First
            </h3>
            <p className="text-gray-600">
              We source premium beans and ingredients, ensuring every sip and
              bite meets our high standards.
            </p>
          </div>
          <div className="text-center">
            <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">
              Community
            </h3>
            <p className="text-gray-600">
              More than a café—we're a gathering place for friends, creatives,
              and coffee lovers alike.
            </p>
          </div>
          <div className="text-center">
            <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">
              Authenticity
            </h3>
            <p className="text-gray-600">
              Korean-inspired flavors and aesthetics, crafted with genuine care
              and attention to detail.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
