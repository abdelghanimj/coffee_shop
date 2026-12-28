
import { useState } from "react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";

function Navbar({ darkMode, toggleDarkMode }) {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const isArabic = i18n.language.startsWith("ar");

  const navLinks = [
    { name: t("home"), href: "#home" },
    { name: t("about"), href: "#about" },
    { name: t("menu"), href: "#menu" },
    { name: t("contact"), href: "#contact" },
  ];

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav
      dir={isArabic ? "rtl" : "ltr"}
      className="relative z-50 bg-[#F8F5F0] px-6 md:px-8 py-5 shadow-sm"
    >
      <div className="flex items-center justify-between gap-4">
        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="text-2xl font-bold text-[#4B2E24]"
        >
          Brew Haven<span className="text-[#C58B55]">.</span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8 text-[#4B2E24]">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="hover:text-[#C58B55] transition"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
       

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3"> <button
  onClick={toggleDarkMode}
  className="text-2xl p-2 rounded-full hover:bg-[#C58B55]/20 transition"
  aria-label="Toggle dark mode"
>
  {darkMode ? "☀️" : "🌙"}
</button>
          <LanguageSwitcher />

          <a
            href="#menu"
            className="bg-[#4B2E24] text-white px-6 py-3 rounded-full hover:bg-[#C58B55] transition"
          >
            {t("orderNow")}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="md:hidden text-3xl text-[#4B2E24] hover:text-[#C58B55] transition"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#F8F5F0] shadow-lg p-6">
          <ul className="flex flex-col gap-5 text-[#4B2E24]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="block hover:text-[#C58B55] transition"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 mt-6">
            <LanguageSwitcher />

            <a
              href="#menu"
              onClick={closeMenu}
              className="bg-[#4B2E24] text-white px-6 py-3 rounded-full hover:bg-[#C58B55] transition"
            >
              {t("orderNow")}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
