
function Hero() {
  return (
    <section
      id="home"
      className="min-h-[85vh] bg-[#F8F5F0] grid grid-cols-1 md:grid-cols-2 items-center px-8 md:px-20 py-12 gap-10"
    >
      {/* Text */}
      <div className="max-w-xl">

        <p className="text-[#C58B55] uppercase tracking-[4px] mb-5">
          Welcome to Brew Haven
        </p>

        <h1 className="text-5xl md:text-7xl font-bold text-[#4B2E24] leading-tight">
          Coffee Made
          <span className="block text-[#C58B55]">
            With Love.
          </span>
        </h1>

        <p className="text-gray-600 mt-6 text-lg leading-relaxed">
          Discover the perfect blend of rich flavors
          and warm moments. Your favorite coffee
          is waiting for you.
        </p>

        <div className="flex gap-4 mt-8 flex-wrap">
          <a href="#menu" className="bg-[#4B2E24] text-white px-7 py-3 rounded-full hover:bg-[#C58B55] transition">
            Explore Menu
          </a>

          <a href="#about" className="border border-[#4B2E24] text-[#4B2E24] px-7 py-3 rounded-full hover:bg-[#4B2E24] hover:text-white transition">
            Learn More
          </a>
        </div>

      </div>

      {/* Coffee Image */}
      <div className="flex justify-center">
        <img
          src="/coffe.jfif"
          alt="Fresh cappuccino coffee"
          className="w-full max-w-md h-[450px] object-cover rounded-3xl shadow-xl"
        />
      </div>

    </section>
  );
}

export default Hero;
