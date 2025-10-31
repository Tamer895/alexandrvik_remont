import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import first from "../../../assets/landing/first.png";
import second from "../../../assets/landing/second.png";
import third from "../../../assets/landing/third.png";
import white from "../../../assets/logo/white.png"

export default function Landing() {
  const images = [first, second, third];
  const [index, setIndex] = useState(0);
  const [config, setConfig] = useState(null);

  useEffect(() => {
    fetch("/data/config.json")
      .then((res) => res.json())
      .then(setConfig)
      .catch(console.error);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  const handleNext = () => setIndex((prev) => (prev + 1) % images.length);
  const handlePrev = () =>
    setIndex((prev) => (prev - 1 + images.length) % images.length);

  const links = [
    { name: "Главная", href: "#" },
    { name: "О нас", href: "#about" },
    { name: "Как стать мастером", href: "#steps" },
    { name: "Контакты", href: "#contacts" },
  ];

  if (!config) return null;

  return (
    <section id="#" className="relative w-full max-md:py-52 md:h-[115vh] md:pb-[10vh] overflow-hidden clip-slant">
      {/* --- Фон --- */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={images[index]}
            src={images[index]}
            alt="background"
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/75"></div>
      </div>

      {/* --- Контент --- */}
      <div className="relative z-20 w-full h-full flex flex-col items-center">
        {/* --- Навигация --- */}
        <header className="max-md:hidden 2xl:px-[10%] hidden lg:flex absolute border-b border-white/20 top-0 left-0 w-full items-center justify-between px-12 h-24 z-30 pointer-events-auto">
          <div className="flex items-center">
                  <img className="w-24 h-24" loading="lazy" src={white} alt="" />
                  <div className="flex flex-col font-bold text-white text-xl uppercase">
                      <span>Федерация</span>
                      <span>Мастеров</span>
                  </div>
                </div>

          <nav className="flex space-x-8">
            {links.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="relative text-white text-md font-semibold transition hover:text-(--primary) group"
              >
                {link.name}
                <span
                  className="absolute left-0 -bottom-1 h-[2px] w-0 bg-(--primary) transition-all duration-300 group-hover:w-full"
                ></span>
              </a>
            ))}
          </nav>

          <a href="#contacts" className="flex items-center justify-center font-bold text-xl border-2 border-white px-6 py-3 rounded-full text-white">
            {config['phone_number']}
          </a>
        </header>

        {/* --- Центральный контент --- */}
        <div className="flex flex-col items-center justify-center text-center text-white h-full px-4 sm:px-8 md:px-10">
          <h1
            data-aos="fade-down"
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight mb-6 uppercase drop-shadow-lg max-w-[90%] sm:max-w-[80%]"
          >
            Стань <span className="max-sm:hidden">востребованным</span> мастером{" "}
            <span className="text-black bg-(--primary) rounded-lg px-3 py-1 inline-block mt-2 sm:mt-0">
              {config['city_for_landing']}
            </span>
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="1000"
            className="w-[90%] sm:w-3/4 max-sm:leading-6 text-sm sm:text-lg opacity-90 mb-10 max-w-3xl"
          >
            <span className="text-(--primary) font-bold">Бесплатное обучение</span> с наставниками, стабильный высокий доход и
            <span className="text-(--primary) font-bold"> ежедневные выплаты.</span> Пройди путь от новичка до профессионала всего за
            5 дней и начни карьеру уже сейчас.
          </p>


          <a
            href={`tel:${config['phone_number_href']}`}
            data-aos="fade-up"
            data-aos-delay="2000"
            className="bg-white text-black text-base sm:text-lg px-10 sm:px-12 py-4 sm:py-5 font-bold cursor-pointer rounded-lg shadow-md hover:bg-white/75 transition"
          >
            Оставить заявку
          </a>
        </div>
      </div>

      {/* --- Кнопки переключения --- */}
      <div className="max-sm:hidden absolute inset-0 flex items-center justify-between px-4 sm:px-6 pb-[10vh] z-30 pointer-events-none">
        <motion.button
          onClick={handlePrev}
          className="pointer-events-auto w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 flex items-center justify-center border-2 border-white/60 rounded-full cursor-pointer hover:bg-white/20 transition"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
        >
          <ChevronLeft size={28} className="text-white" />
        </motion.button>

        <motion.button
          onClick={handleNext}
          className="pointer-events-auto w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 flex items-center justify-center border-2 border-white/60 rounded-full cursor-pointer hover:bg-white/20 transition"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
        >
          <ChevronRight size={28} className="text-white" />
        </motion.button>
      </div>
    </section>
  );
}
