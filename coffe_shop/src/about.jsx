
function About() {
  return (
    <section
      id="about"
      className="bg-white py-24 px-8 md:px-20"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Image */}
        <div>
          <img
            src="/coffe1.jfif"
            alt="Coffee shop interior"
            className="w-full h-[450px] object-cover rounded-3xl"
          />
        </div>

        {/* Content */}
        <div>
          <p className="text-[#C58B55] uppercase tracking-[4px] mb-4">
            About Our Coffee
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#4B2E24] leading-tight">
            More Than Coffee,
            <span className="block text-[#C58B55]">
              It's an Experience.
            </span>
          </h2>

          <p className="text-gray-600 mt-6 leading-8">
            At Brew Haven, we believe every cup tells a story.
            We carefully select the finest coffee beans to
            bring you rich flavors and unforgettable moments.
          </p>

          <p className="text-gray-600 mt-4 leading-8">
            Whether you're starting your morning or enjoying
            a peaceful afternoon, we're here to make
            every moment special.
          </p>

          <a
            href="#menu"
            className="inline-block mt-8 bg-[#4B2E24] text-white px-8 py-3 rounded-full hover:bg-[#C58B55] transition"
          >
            Discover More
          </a>
        </div>

      </div>
    </section>
  );
}

export default About;
