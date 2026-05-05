import { Button } from "@/components/Button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const navLinks = [
  { href: "#about", key: "nav.about" },
  { href: "#projects", key: "nav.projects" },
  { href: "#experience", key: "nav.experience" },
  { href: "#testimonials", key: "nav.testimonials" },
];

const languages = ["uz", "en", "ru"];

export const Navbar = () => {
  const { t, i18n } = useTranslation();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLanguage, setActiveLanguage] = useState("en");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const changeLanguage = (lang) => {
    if (lang === activeLanguage) return; 
    setActiveLanguage(lang);
    i18n.changeLanguage(lang);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "glass-strong py-3" : "bg-transparent py-5"
        }`}
    >
      <nav className="container mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="text-xl font-bold hover:text-primary">
          PM<span className="text-primary">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2">

          {/* Nav Links */}
          <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-white/10 rounded-full transition"
              >
                {t(link.key)}
              </a>
            ))}
          </div>

          {/* Language */}
          <div className="ml-3 flex items-center gap-1 bg-white/10 rounded-full p-1">
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => changeLanguage(lang)}
                className={`px-3 py-1 text-xs rounded-full transition ${activeLanguage === lang
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <Button size="sm">{t("nav.contact")}</Button>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen((p) => !p)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-strong">
          <div className="container mx-auto px-6 py-6 flex flex-col gap-4">

            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg text-muted-foreground hover:text-foreground"
              >
                {t(link.key)}
              </a>
            ))}

            {/* Language Mobile */}
            <div className="flex gap-2">
              {languages.map((lang) => (
                <button
                  key={lang}
                  onClick={() => changeLanguage(lang)}
                  className={`px-3 py-1 rounded-full ${activeLanguage === lang
                      ? "bg-primary text-white"
                      : "text-muted-foreground"
                    }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>

            <Button onClick={() => setIsMobileMenuOpen(false)}>
              {t("nav.contact")}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};