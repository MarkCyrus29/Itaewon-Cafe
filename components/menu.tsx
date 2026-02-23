import Image from "next/image";

const menuItems = [
  {
    name: "Signature Matcha Latte",
    description:
      "Smooth ceremonial matcha whisked to perfection with steamed milk",
    price: "$12",
  },
  {
    name: "Iced Americano",
    description: "Double espresso shots over ice, crisp and refreshing",
    price: "$8",
  },
  {
    name: "Honey Butter Croissant",
    description: "Flaky, buttery layers brushed with Korean honey",
    price: "$7",
  },
  {
    name: "Bingsu",
    description: "Shaved ice dessert with condensed milk and fresh toppings",
    price: "$10",
  },
  {
    name: "Hotteok",
    description: "Sweet Korean pancake filled with brown sugar and butter",
    price: "$6",
  },
  {
    name: "Yuzu Ade Lemonade",
    description: "Refreshing citrus drink with a hint of ginger",
    price: "$9",
  },
];

export function Menu() {
  return (
    <section id="menu" className="scroll-mt-8 py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs tracking-widest uppercase text-[#8b7355] mb-4">
            What We Serve
          </p>
          <h2 className="font-serif text-5xl font-bold text-gray-900">
            Our Menu
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            {menuItems.map((item, index) => (
              <div key={index} className="border-b border-gray-200 pb-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-serif text-lg font-bold text-gray-900">
                    {item.name}
                  </h3>
                  <span className="text-[#8b7355] font-semibold">
                    {item.price}
                  </span>
                </div>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="relative h-96 md:h-full">
            <Image
              src="/images/menu.jpg"
              alt="Menu items"
              fill
              className="object-cover rounded-lg"
            />
          </div>
        </div>

        <p className="text-center text-gray-600 text-sm mt-12">
          Additional pastries and drinks available. Please ask our staff for
          recommendations.
        </p>
      </div>
    </section>
  );
}
