import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../../../assets/logo/primary.png";

export default function Header() {
  const [showHeader, setShowHeader] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
    const [config, setConfig] = useState(null);
  
    useEffect(() => {
      fetch("/data/config.json")
        .then((res) => res.json())
        .then(setConfig)
        .catch(console.error);
    }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth >= 1024) {
        setShowHeader(window.scrollY > 200);
      } else {
        setShowHeader(true);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const links = [
    { name: "Главная", href: "#" },
    { name: "О нас", href: "#about" },
    { name: "Как стать мастером", href: "#steps" },
    { name: "Контакты", href: "#contacts" },
  ];


  if (!config) return null;

  return (
    <>
      {/* ===== HEADER ===== */}
      <header
        className={`
          fixed 2xl:px-[10%] top-0 left-0 z-40 w-full h-20 sm:h-24 flex items-center justify-between px-6 sm:px-12
          bg-white shadow-lg font-semibold transition-all duration-500 ease-in-out
          ${showHeader ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}
        `}
      >
        {/* --- ЛОГОТИП --- */}
        <div className="flex items-center">
          <img className="w-16 h-16 sm:w-20 sm:h-20" loading="lazy" src={logo} alt="logo" />
          <div className="flex flex-col font-bold text-(--primary) text-lg sm:text-xl uppercase ml-2 leading-tight">
            <span>Федерация</span>
            <span>Мастеров</span>
          </div>
        </div>

        {/* --- ДЕСКТОП МЕНЮ --- */}
        <nav className="hidden lg:flex space-x-8">
          {links.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              className="relative text-gray-900 text-md font-semibold transition hover:text-(--primary) group"
            >
              {link.name}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-(--primary) transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* --- ТЕЛЕФОН (desktop only) --- */}
        <a href={`tel:${config['phone_number_href']}`} className="hidden lg:flex items-center justify-center font-bold text-xl border-2 border-(--primary) px-6 py-3 rounded-full text-gray-900 hover:text-white hover:bg-(--primary) duration-200 cursor-pointer ease-linear">
          {config['phone_number']}
        </a>

        {/* --- БУРГЕР (mobile/tablet) --- */}
        <button
          onClick={() => setMenuOpen(true)}
          className="lg:hidden flex items-center justify-center w-10 h-10 rounded-md hover:bg-gray-100 transition"
        >
          <Menu size={28} className="text-gray-800" />
        </button>
      </header>

      {/* ===== МОДАЛЬНОЕ МЕНЮ ===== */}
      <div
        className={`fixed inset-0 z-50 flex justify-end transition-all duration-500 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Затемнение + блюр */}
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-500 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        ></div>

        {/* Само меню */}
        <div
          className={`relative bg-white w-3/4 sm:w-2/3 md:w-1/2 h-full p-8 flex flex-col justify-between transform transition-transform duration-500 ease-in-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Верхняя часть */}
          <div>
            <div className="w-full flex items-center justify-end mb-12">
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 rounded-md hover:bg-gray-100 transition"
              >
                <X size={28} className="text-gray-700" />
              </button>
            </div>

            <nav className="flex flex-col space-y-6">
              {links.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-gray-900 text-lg font-semibold hover:text-(--primary) transition"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Номер телефона */}
          <div className="mt-12">
            <div className="font-bold text-lg border-2 border-(--primary) px-6 py-3 rounded-full text-gray-900 hover:text-white hover:bg-(--primary) duration-200 cursor-pointer text-center">
              +7 (495) 134-93-85
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
