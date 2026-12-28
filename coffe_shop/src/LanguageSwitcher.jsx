
import { useTranslation } from "react-i18next";

function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const changeLanguage = (e) => {
    const language = e.target.value;

    i18n.changeLanguage(language);

    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  };

  return (
    <select
      value={i18n.language.startsWith("ar") ? "ar" : i18n.language.startsWith("fr") ? "fr" : "en"}
      onChange={changeLanguage}
      aria-label="Choose language"
      className="bg-white border border-[#C58B55] text-[#4B2E24] px-3 py-2 rounded-lg cursor-pointer outline-none"
    >
      <option value="en">🇬🇧 English</option>
      <option value="fr">🇫🇷 Français</option>
      <option value="ar">🇲🇦 العربية</option>
    </select>
  );
}

export default LanguageSwitcher;
