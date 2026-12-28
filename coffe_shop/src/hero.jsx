
import { useTranslation } from "react-i18next";

function Hero() {
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language.startsWith("ar");

  return (
    <section
      id="home"
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-[85vh] bg-[#F8F5F0] dark:bg-[#1C1917] grid grid-cols-1 md:grid-cols-2 items-center px-8 md:px-20 py-12 gap-10 transition-colors duration-300"
    >
      {/* Text */}
      <div className="max-w-xl">
        <p className="text-[#C58B55] uppercase tracking-[4px] mb-5">
          {t("welcome")}
        </p>

        <h1 className="text-5xl md:text-7xl font-bold text-[#4B2E24] dark:text-[#F8F5F0] leading-tight">
          {t("coffeeMade")}

          <span className="block text-[#C58B55]">
            {t("withLove")}
          </span>
        </h1>

        <p className="text-gray-600 dark:text-gray-300 mt-6 text-lg leading-relaxed">
          {t("heroDescription")}
        </p>

        <div className="flex gap-4 mt-8 flex-wrap">
          <a
            href="#menu"
            className="bg-[#4B2E24] dark:bg-[#C58B55] text-white px-7 py-3 rounded-full hover:bg-[#C58B55] dark:hover:bg-[#A96F3D] transition"
          >
            {t("exploreMenu")}
          </a>

          <a
            href="#about"
            className="border border-[#4B2E24] dark:border-[#C58B55] text-[#4B2E24] dark:text-[#F8F5F0] px-7 py-3 rounded-full hover:bg-[#4B2E24] dark:hover:bg-[#C58B55] hover:text-white transition"
          >
            {t("learnMore")}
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
