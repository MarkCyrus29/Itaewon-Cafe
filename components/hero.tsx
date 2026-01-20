import Image from "next/image";

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <Image
        src="/header.jpg"
        alt="Itaewon St. Cafe"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
        <p className="text-sm tracking-widest uppercase mb-4 opacity-90">
          Welcome to Itaewon
        </p>
        <h1 className="font-serif text-6xl md:text-7xl font-bold mb-4">
          Itaewon St. Cafe
        </h1>
        <p className="text-lg md:text-xl max-w-md opacity-90">
          A cozy haven for coffee lovers
        </p>
      </div>
    </section>
  );
}
