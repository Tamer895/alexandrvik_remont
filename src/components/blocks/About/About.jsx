import React from "react";
import { Award } from 'lucide-react'; // если нужно — можно заменить на чёрный вариант

export default function AboutCompany() {
  return (
    <section
      id="about"
      className="relative w-full bg-white text-black py-16 sm:py-20 lg:py-24 px-4 sm:px-8 md:px-12 lg:px-[10%] overflow-hidden"
    >
      {/* Контейнер */}
      <div className="relative z-10 max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center lg:items-start gap-12 sm:gap-16">
        
        {/* Левая часть — текстовый блок */}
        <div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center lg:items-start text-center lg:text-left w-full lg:w-1/2"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-tight mb-4 sm:mb-6">
            Работайте в{" "}
            <span className="text-(--primary) rounded-lg">
              надежной компании
            </span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl leading-relaxed text-gray-700 mb-8 sm:mb-10 max-w-[95%]">
            <span className="font-semibold text-black">«Федерация Мастеров»</span> — часть
            крупного холдинга с 17-летним опытом на рынке. Нам доверяют, а нашим
            специалистам мы обеспечиваем стабильный поток заказов. Более{" "}
            <span className="font-bold text-(--primary)">1000 мастеров</span> уже работают
            с нами по всей России.
          </p>

          <a
            href="#contacts"
            className="bg-(--primary) text-white px-8 sm:px-10 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold transition hover:bg-(--primary)/90"
          >
            Отправить заявку
          </a>
        </div>

        {/* Правая часть — карточка с визуалом */}
        <div
          className="w-full lg:w-1/2 flex justify-center"
        >
          <div className="relative bg-white border border-gray-200 rounded-none p-6 sm:p-8 md:p-10 flex flex-col items-center text-center transition-all duration-500">
            <div className="absolute -top-8 sm:-top-10 bg-(--primary) text-white font-bold text-lg sm:text-xl rounded-full w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
              <Award size={36} />
            </div>

            <h3 className="text-xl sm:text-3xl font-bold mb-3 sm:mb-4 mt-6">
              17 лет опыта
            </h3>

            <hr className="w-14 sm:w-16 border-(--primary) border-2 rounded-full mb-3 sm:mb-4" />

            <p className="text-gray-700 font-medium text-sm sm:text-base md:text-lg max-w-sm">
              Сотни мастеров по всей стране работают вместе с нами, строя стабильное и
              уверенное будущее.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
