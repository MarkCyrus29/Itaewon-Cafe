import Image from "next/image";

export function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-8 py-20 px-6 bg-[#faf9f7]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs tracking-widest uppercase text-[#8b7355] mb-4">
            Our Space
          </p>
          <h2 className="font-serif text-5xl font-bold text-gray-900">
            Gallery
          </h2>
        </div>

        {/* Bento-style grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {/* Left Column */}
          <div className="flex flex-col gap-4">
            {/* Top left big */}
            <div className="relative w-full aspect-square rounded-lg overflow-hidden">
              <Image
                src="/images/gallery-1.jpg"
                alt="Latte art"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Bottom left two small stacked */}
            <div className="grid grid-cols-2 gap-4">
              <div className="relative w-full aspect-square rounded-lg overflow-hidden">
                <Image
                  src="/images/gallery-4.jpg"
                  alt="Drink"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="relative w-full aspect-square rounded-lg overflow-hidden">
                <Image
                  src="/images/gallery-5.jpg"
                  alt="Iced coffee"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-4">
            {/* Top right two small */}
            <div className="grid grid-cols-2 gap-4">
              <div className="relative w-full aspect-square rounded-lg overflow-hidden">
                <Image
                  src="/images/gallery-2.jpg"
                  alt="Cafe interior"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="relative w-full aspect-square rounded-lg overflow-hidden">
                <Image
                  src="/images/gallery-3.jpg"
                  alt="Pastry"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Bottom right big */}
            <div className="relative w-full aspect-square rounded-lg overflow-hidden">
              <Image
                src="/images/gallery-6.jpg"
                alt="Matcha drink"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>

        <p className="text-center text-gray-600 text-sm mt-12">
          Follow us on Instagram @itaewonstcafe for more updates
        </p>
      </div>
    </section>
  );
}
