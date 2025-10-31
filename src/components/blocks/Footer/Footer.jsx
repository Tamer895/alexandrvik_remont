import React, { useState, useEffect } from "react";
import white from "../../../assets/logo/white.png";

export default function Footer() {
  const [config, setConfig] = useState(null);

  useEffect(() => {
    fetch("/data/config.json")
      .then((res) => res.json())
      .then(setConfig)
      .catch(console.error);
  }, []);
  const links = [
    { name: "Главная", href: "#" },
    { name: "О нас", href: "#about" },
    { name: "Как стать мастером", href: "#steps" },
    { name: "Контакты", href: "#contacts" },
  ];


  if (!config) return null;
  return (
    <footer className="w-full bg-black text-white py-12 px-6 sm:px-10 lg:px-[10%]">
      {/* --- Контейнер --- */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
        {/* Логотип */}
        <div className="flex items-center gap-4">
          <img
            className="w-20 h-20 object-contain"
            loading="lazy"
            src={white}
            alt="Федерация мастеров"
          />
          <div className="flex flex-col font-bold text-xl uppercase leading-tight">
            <span>Федерация</span>
            <span>Мастеров</span>
          </div>
        </div>

        {/* Навигация */}
        <nav className="flex flex-wrap gap-6 sm:gap-8 text-gray-300">
          {links.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              className="relative font-semibold transition hover:text-(--primary)"
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>

      {/* Разделительная линия */}
      <hr className="border-white/20 my-10" />

      {/* Юридическая информация */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center text-gray-400 text-sm gap-3">
        <p>
          © {new Date().getFullYear()} Федерация Мастеров. Все права защищены.
        </p>

        <div className="flex flex-col sm:flex-row gap-1 sm:gap-4 text-gray-500">
          <span>{config['ie']}</span>
          <span>ИНН: {config['inn']}</span>
          <span>ОГРНИП: {config['ogrnip']}</span>
        </div>
      </div>
    </footer>
  );
}
